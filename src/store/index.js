import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useStore = defineStore('main', () => {
  // 1. ТОВАРЫ
  const savedProducts = localStorage.getItem('pharmacy_products')
  const products = ref(savedProducts ? JSON.parse(savedProducts) : [
    { id: 1, name: 'Витамин C 500мг', price: 450, category: 'Витамины', image: 'https://media.uteka.ru/media/768/3/18/318b6b130579ff004595ada129df09af.jpg', description: 'Аскорбиновая кислота. Поддержка иммунитета.' },
    { id: 2, name: 'Парацетамол', price: 120, category: 'Лекарства', image: 'https://avatars.mds.yandex.net/get-mpic/16418886/2a00000197c5b48a1c33279bbdb6bef585d1/orig', description: 'Жаропонижающее и обезболивающее.' },
    { id: 3, name: 'Маска медицинская', price: 200, category: 'Средства защиты', image: 'https://avatars.mds.yandex.net/get-mpic/5177644/img_id911291060936529486.jpeg/orig', description: 'Трехслойная защитная маска.' },
    { id: 4, name: 'Набор пластырей', price: 150, category: 'Средства защиты', image: 'https://sc.api.megapteka.ru/items/1b/3b/da196bcb47ce39c0c42b08e8a385fdccdef3e301f5879bf2a4d65ca8743170a4-cmpr.jpg', description: 'Бактерицидные пластыри разных размеров.' },
    { id: 5, name: 'Спрей для носа', price: 380, category: 'Лекарства', image: 'https://xn----7sbatzcnpe0ae.xn--p1ai/sites/default/files/2025-11/%D1%80%D0%B8%D0%BD%20140.png', description: 'Сосудосуживающий спрей от заложенности носа.' },
    { id: 6, name: 'Поливитамины', price: 890, category: 'Витамины', image: 'https://media.uteka.ru/media/big/e/fb/efb79ebb3d4f1cdd7fd780a3dc2f554f.jpg', description: 'Комплекс витаминов для поддержки иммунитета.' },
    { id: 7, name: 'Антисептик для рук', price: 250, category: 'Средства защиты', image: 'https://www.letu.ru/common/img/pim/2025/01/TL_1f82bb9a-d120-4668-8680-13ced93b3558.jpg', description: 'Гель-антисептик с увлажняющими компонентами.' },
    { id: 8, name: 'Ромашка аптечная', price: 110, category: 'Травы', image: 'https://aptstore.ru/upload/iblock/8e1/romashka-aptechnaya-tsvetki-pach-50g_detail_10815.jpg', description: 'Успокаивающий травяной чай.' },
    { id: 9, name: 'Пантенол крем', price: 320, category: 'Лекарства', image: 'https://media.uteka.ru/media/1024/a/2f/a2fe9baa2fa10f225cbda2c8e7352e3a.jpg', description: 'Заживляющий крем для поврежденной кожи.' },
  ])

  watch(products, (newProducts) => {
    localStorage.setItem('pharmacy_products', JSON.stringify(newProducts))
  }, { deep: true })

  // 2. КОРЗИНА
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
      if (item.quantity === 3) {
        total += 2 * item.price; 
      } else {
        total += item.quantity * item.price;
      }
    });
    return total;
  })

  // 3. ПОЛЬЗОВАТЕЛЬ И АВТОРИЗАЦИЯ
  const savedUser = localStorage.getItem('pharmacy_user')
  const currentUser = ref(savedUser ? JSON.parse(savedUser) : null)

  watch(currentUser, (newUser) => {
    if (newUser) {
      localStorage.setItem('pharmacy_user', JSON.stringify(newUser))
    } else {
      localStorage.removeItem('pharmacy_user')
    }
  }, { deep: true })

  // ВОТ ОНА, ПЕРЕМЕННАЯ isAdmin:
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