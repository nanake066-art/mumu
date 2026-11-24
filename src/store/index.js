import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useStore = defineStore('main', () => {
  // 1. ТОВАРЫ (с сохранением)
  const savedProducts = localStorage.getItem('pharmacy_products')
  
  const products = ref(savedProducts ? JSON.parse(savedProducts) : [
    { id: 1, name: 'Витамин C 500мг', price: 450, category: 'Витамины', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=400&auto=format&fit=crop', description: 'Аскорбиновая кислота. Поддержка иммунитета.' },
    { id: 2, name: 'Парацетамол', price: 120, category: 'Лекарства', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop', description: 'Жаропонижающее и обезболивающее.' },
    { id: 3, name: 'Маска медицинская', price: 200, category: 'Средства защиты', image: 'https://images.unsplash.com/photo-1586942626303-7b5b3045d41b?q=80&w=400&auto=format&fit=crop', description: 'Трехслойная защитная маска.' },
  ])

  watch(products, (newProducts) => {
    localStorage.setItem('pharmacy_products', JSON.stringify(newProducts))
  }, { deep: true })

  // 2. КОРЗИНА (с сохранением)
  const savedCart = localStorage.getItem('pharmacy_cart')
  const cart = ref(savedCart ? JSON.parse(savedCart) : [])

  watch(cart, (newCart) => {
    localStorage.setItem('pharmacy_cart', JSON.stringify(newCart))
  }, { deep: true })

  const addToCart = (product) => {
    const item = cart.value.find(i => i.id === product.id)
    if (item) {
      item.quantity++
    } else {
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  const removeFromCart = (id) => {
    cart.value = cart.value.filter(i => i.id !== id)
  }

  const decreaseQuantity = (id) => {
    const item = cart.value.find(i => i.id === id)
    if (item) {
      if (item.quantity > 1) {
        item.quantity--
      } else {
        removeFromCart(id)
      }
    }
  }

  const cartTotal = computed(() => {
    let total = 0;
    cart.value.forEach(item => {
      const paidItems = item.quantity - Math.floor(item.quantity / 3);
      total += paidItems * item.price;
    });
    return total;
  })

  // 3. ПОЛЬЗОВАТЕЛЬ И АВТОРИЗАЦИЯ (с сохранением)
  const savedUser = localStorage.getItem('pharmacy_user')
  const currentUser = ref(savedUser ? JSON.parse(savedUser) : null)

  watch(currentUser, (newUser) => {
    if (newUser) {
      localStorage.setItem('pharmacy_user', JSON.stringify(newUser))
    } else {
      localStorage.removeItem('pharmacy_user')
    }
  }, { deep: true })

  const isAdmin = ref(false)

  const loginAdmin = (loginInput, passInput) => {
    if (loginInput === 'admin' && passInput === '1234') {
      isAdmin.value = true
      return true
    }
    return false
  }

  const logoutAdmin = () => { 
    isAdmin.value = false 
  }

  const registerUser = (name, phone, password) => {
    const cardNumber = '7890-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000)
    currentUser.value = {
      name: name,
      phone: phone,
      password: password,
      bonusCard: cardNumber,
      bonusPoints: 0,
      orders: [] 
    }
    return true
  }

  const loginUser = (phone, password) => {
    if (currentUser.value && currentUser.value.phone === phone && currentUser.value.password === password) {
      return true
    }
    return false
  }

  const logoutUser = () => { 
    currentUser.value = null 
  }

  const useBonuses = (amount) => {
    if (currentUser.value && currentUser.value.bonusPoints >= amount) {
      currentUser.value.bonusPoints -= amount
      return true
    }
    return false
  }

  const checkout = (finalAmount, usedBonuses) => {
    if (!currentUser.value) return false;
    
    const earnedPoints = Math.floor(finalAmount * 0.05);
    currentUser.value.bonusPoints += earnedPoints;
    
    const newOrder = {
      id: 'ORD-' + Math.floor(Math.random() * 1000000),
      date: new Date().toLocaleDateString('ru-RU') + ' ' + new Date().toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'}),
      items: [...cart.value],
      totalPaid: finalAmount,
      earnedPoints: earnedPoints,
      usedBonuses: usedBonuses || 0
    };
    
    currentUser.value.orders.unshift(newOrder);
    cart.value = [];
    return true;
  }

  const addProduct = (newProduct) => {
    const newId = products.value.length > 0 ? Math.max(...products.value.map(p => p.id)) + 1 : 1;
    products.value.push({ ...newProduct, id: newId })
  }

  const updateProduct = (updatedProduct) => {
    const index = products.value.findIndex(p => p.id === updatedProduct.id)
    if (index !== -1) {
      products.value[index] = { ...updatedProduct }
    }
  }

  return { 
    products, cart, addToCart, removeFromCart, decreaseQuantity, cartTotal,
    isAdmin, loginAdmin, logoutAdmin,
    currentUser, registerUser, loginUser, logoutUser, useBonuses,
    checkout, addProduct, updateProduct 
  }
})