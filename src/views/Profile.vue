<template>
  <div class="card" style="max-width: 600px; margin: 0 auto;">
    
    <!-- ЕСЛИ НЕ ВОШЕЛ (Формы входа/регистрации оставляем как были) -->
    <div v-if="!store.currentUser">
      <h2 style="text-align: center; margin-bottom: 20px;">Личный кабинет</h2>
      
      <div style="display: flex; gap: 10px; margin-bottom: 20px;">
        <button @click="isLogin = true" :style="{ flex: 1, background: isLogin ? 'var(--primary-color)' : '#eee', color: isLogin ? 'white' : 'var(--text-dark)' }">Вход</button>
        <button @click="isLogin = false" :style="{ flex: 1, background: !isLogin ? 'var(--primary-color)' : '#eee', color: !isLogin ? 'white' : 'var(--text-dark)' }">Регистрация</button>
      </div>

      <div v-if="isLogin" style="display: flex; flex-direction: column; gap: 15px;">
        <input v-model="phone" type="tel" placeholder="Номер телефона" />
        <input v-model="password" type="password" placeholder="Пароль" />
        <button @click="doLogin" style="padding: 12px;">Войти</button>
        <p v-if="error" style="color: red; font-size: 14px;">Неверные данные (или зарегистрируйтесь)</p>
      </div>

      <div v-else style="display: flex; flex-direction: column; gap: 15px;">
        <input v-model="name" type="text" placeholder="Ваше имя" />
        <input v-model="phone" type="tel" placeholder="Номер телефона" />
        <input v-model="password" type="password" placeholder="Придумайте пароль" />
        <button @click="doRegister" style="padding: 12px;">Зарегистрироваться</button>
        <p style="font-size: 12px; color: #999;">При регистрации автоматически создается бонусная карта.</p>
      </div>
    </div>

    <!-- ЕСЛИ ВОШЕЛ -->
    <div v-else>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2>Привет, {{ store.currentUser.name }}!</h2>
        <button @click="store.logoutUser" style="background: #ffcdd2; color: #d32f2f; padding: 5px 15px;">Выйти</button>
      </div>
      
      <!-- Карта -->
      <div style="background: linear-gradient(135deg, #e6e6fa, #b39ddb); padding: 20px; border-radius: 16px; color: white; box-shadow: var(--shadow); margin-bottom: 30px;">
        <h3 style="margin-bottom: 15px;">💳 Бонусная карта</h3>
        
        <div @click="showCard = !showCard" style="cursor: pointer; display: flex; align-items: center; gap: 10px;">
          <p style="font-size: 20px; letter-spacing: 2px;">
            {{ showCard ? store.currentUser.bonusCard : '**** **** **** ****' }}
          </p>
          <span style="font-size: 12px; opacity: 0.8;">(нажмите, чтобы показать)</span>
        </div>
        
        <p style="margin-top: 15px; font-size: 16px;">Баллов на счету: <b>{{ store.currentUser.bonusPoints }}</b></p>
      </div>

      <!-- ИСТОРИЯ ЗАКАЗОВ -->
      <h3 style="margin-bottom: 15px; border-bottom: 2px solid var(--primary-color); padding-bottom: 5px;">История заказов</h3>
      
      <div v-if="!store.currentUser.orders || store.currentUser.orders.length === 0" style="color: var(--text-light);">
        У вас пока нет заказов.
      </div>
      
      <div v-else style="display: flex; flex-direction: column; gap: 15px;">
        <div v-for="order in store.currentUser.orders" :key="order.id" style="border: 1px solid #eee; padding: 15px; border-radius: 12px; background: #fafafa;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-light);">
            <span>Заказ: {{ order.id }}</span>
            <span>{{ order.date }}</span>
          </div>
          
          <!-- Список товаров в заказе -->
          <div style="margin-bottom: 10px;">
            <p v-for="item in order.items" :key="item.id" style="font-size: 14px; margin: 4px 0;">
              • {{ item.name }} <span style="color: var(--text-light);">x{{ item.quantity }}</span>
            </p>
          </div>

          <div style="border-top: 1px dashed #ccc; padding-top: 10px; display: flex; justify-content: space-between; font-size: 14px;">
            <span>Оплачено: <b>{{ order.totalPaid }} ₽</b></span>
            <span style="color: var(--primary-hover);">Начислено баллов: +{{ order.earnedPoints }}</span>
          </div>
          <div v-if="order.usedBonuses > 0" style="font-size: 12px; color: #d32f2f; margin-top: 5px;">
            Списано баллов: -{{ order.usedBonuses }}
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from '../store'

const store = useStore()

const isLogin = ref(true)
const showCard = ref(false)
const error = ref(false)

const name = ref('')
const phone = ref('')
const password = ref('')

const doRegister = () => {
  if(!name.value || !phone.value || !password.value) return alert('Заполните все поля!')
  store.registerUser(name.value, phone.value, password.value)
  error.value = false
}

const doLogin = () => {
  const success = store.loginUser(phone.value, password.value)
  if (!success) error.value = true
  else error.value = false
}
</script>