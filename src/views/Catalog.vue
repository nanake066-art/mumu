<template>
  <div>
    <div style="display: flex; gap: 20px; margin-bottom: 20px;">
      <input v-model="search" type="text" placeholder="Поиск лекарств..." style="flex: 1;" />
      <select v-model="category">
        <option value="">Все категории</option>
        <option value="Витамины">Витамины</option>
        <option value="Лекарства">Лекарства</option>
        <option value="Средства защиты">Средства защиты</option>
        <option value="Травы">Травы</option>
      </select>
    </div>

    <div style="background: #e6e6fa; padding: 15px; border-radius: 12px; margin-bottom: 20px; text-align: center;">
      <b>Акция!</b> При покупке 3-х товаров из одной категории — <b>3-й товар в подарок (2+1=2)</b>!
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px;">
      <!-- ВОТ ТУТ МЫ ИСПОЛЬЗУЕМ НАШ КОМПОНЕНТ -->
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id" 
        :product="product" 
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from '../store'
import ProductCard from '../components/ProductCard.vue' // Импортируем компонент

const store = useStore()
const search = ref('')
const category = ref('')

const filteredProducts = computed(() => {
  return store.products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.value.toLowerCase())
    const matchCategory = category.value ? p.category === category.value : true
    return matchSearch && matchCategory
  })
})
</script>