<template>
  <div class="card product-card">
    <div class="image-container">
      <!-- Если картинка есть, показываем её. Если нет — серый фон-заглушка -->
      <img v-if="product.image" :src="product.image" :alt="product.name" class="product-image" />
      <div v-else class="no-image">Нет фото</div>
    </div>
    
    <h3>{{ product.name }}</h3>
    <p class="category">{{ product.category }}</p>
    <p class="price">{{ product.price }} ₽</p>
    
    <div class="actions">
      <router-link :to="'/product/' + product.id" class="btn-outline">Детали</router-link>
      <button @click="store.addToCart(product)" class="btn-primary">В корзину</button>
    </div>
  </div>
</template>

<script setup>
import { useStore } from '../store'

const props = defineProps({
  product: { type: Object, required: true }
})

const store = useStore()
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* Чтобы кнопки были всегда внизу */
}
.image-container {
  width: 100%;
  height: 180px;
  background-color: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-image {
  width: 100%;
  height: 100%;
  object-fit: contain; /* Картинка не обрежется, а впишется */
  background-color: rgb(255, 255, 255);
}
.no-image {
  color: #ffffff;
  font-size: 14px;
}
h3 { font-size: 18px; margin-bottom: 5px; }
.category { color: var(--text-light); font-size: 13px; margin-bottom: 10px; }
.price { font-size: 20px; font-weight: bold; color: var(--primary-hover); margin-bottom: 15px; }
.actions { display: flex; gap: 10px; margin-top: auto; }
.btn-outline {
  flex: 1;
  text-align: center;
  padding: 8px;
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
  border-radius: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: 0.3s;
}
.btn-outline:hover { background: var(--bg-color); }
.btn-primary { flex: 1; padding: 8px; font-size: 14px; }
</style>