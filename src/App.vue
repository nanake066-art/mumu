<template>
  <div>
    <header class="header">
      <div class="container header-content">
        <!-- Новый логотип без смайлика -->
        <h1 class="logo">LAVENDER PHARMA</h1>
        
        <nav>
          <router-link to="/">Каталог</router-link>
          <router-link to="/pharmacies">Аптеки</router-link>
          <router-link to="/cart" class="cart-link">
            Корзина 
            <span v-if="store.cart.length" class="cart-badge">{{ store.cart.length }}</span>
          </router-link>
          <router-link to="/profile">Профиль</router-link>
          <router-link to="/admin" class="admin-link">Сотрудникам</router-link>
        </nav>
      </div>
    </header>
    
    <main class="container" style="margin-top: 40px; min-height: 70vh;">
      <router-view />
    </main>
    
    <footer class="footer">
      © 2026 Lavender Pharma. Здоровье с заботой.
    </footer>
  </div>
</template>

<script setup>
import { useStore } from './store'
const store = useStore()
</script>

<style scoped>
/* Применяем шрифты */
:global(body) {
  font-family: 'Inter', sans-serif;
}
:global(h1), :global(h2), :global(h3), :global(.logo) {
  font-family: 'Montserrat', sans-serif;
}

.header {
  background-color: var(--white);
  box-shadow: 0 2px 15px rgba(179, 157, 219, 0.15);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 22px;
  font-weight: 700;
  color: var(--primary-hover);
  letter-spacing: 1px;
}
nav {
  display: flex;
  gap: 30px;
  align-items: center;
}
nav a {
  text-decoration: none;
  color: var(--text-dark);
  font-weight: 600;
  font-size: 15px;
  transition: color 0.3s;
  position: relative;
}
nav a:hover, nav a.router-link-active {
  color: var(--primary-color);
}
.admin-link {
  color: var(--text-light) !important;
  font-size: 14px !important;
}
.admin-link:hover {
  color: var(--primary-color) !important;
}

/* Стили для бейджика корзины */
.cart-link {
  display: flex;
  align-items: center;
  gap: 5px;
}
.cart-badge {
  background: var(--primary-color);
  color: white;
  font-size: 12px;
  padding: 2px 7px;
  border-radius: 50px;
}
.footer {
  text-align: center;
  padding: 30px;
  color: var(--text-light);
  font-size: 14px;
  border-top: 1px solid rgba(179, 157, 219, 0.2);
  margin-top: 40px;
}
</style>