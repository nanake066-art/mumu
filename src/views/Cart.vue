<template>
  <div class="card">
    <!-- ЭКРАН УСПЕШНОГО ЗАКАЗА -->
    <div v-if="isSuccess" style="text-align: center; padding: 40px 0;">
      <h2 style="color: var(--primary-hover); margin-bottom: 15px;">Заказ успешно оформлен!</h2>
      <p style="margin-bottom: 20px; font-size: 18px;">Спасибо за покупку. Вам начислено <b>{{ earnedPoints }}</b> бонусных баллов.</p>
      <p style="color: var(--text-light); margin-bottom: 30px;">Вы можете посмотреть детали заказа в личном кабинете.</p>
      <router-link to="/profile" style="text-decoration: none;">
        <button style="padding: 12px 30px; font-size: 16px; margin-right: 10px;">В личный кабинет</button>
      </router-link>
      <router-link to="/" style="text-decoration: none;">
        <button style="padding: 12px 30px; font-size: 16px; background: transparent; border: 1px solid var(--primary-color); color: var(--primary-color);">В каталог</button>
      </router-link>
    </div>

    <!-- ОБЫЧНАЯ КОРЗИНА -->
    <div v-else>
      <h2>Ваша корзина</h2>
      
      <div v-if="store.cart.length === 0" style="margin-top: 20px; color: var(--text-light);">
        Корзина пуста. Перейдите в каталог.
      </div>

      <div v-else>
        <!-- СПИСОК ТОВАРОВ -->
        <div v-for="item in store.cart" :key="item.id" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 15px 0;">
          <div style="display: flex; align-items: center; gap: 15px;">
            <img :src="item.image" style="width: 50px; height: 50px; object-fit: contain; border-radius: 8px;" v-if="item.image" />
            <div>
              <h4>{{ item.name }}</h4>
              
              <!-- БЛОК С КНОПКАМИ ПЛЮС И МИНУС -->
              <div style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
                <button @click="store.decreaseQuantity(item.id)" style="width: 28px; height: 28px; padding: 0; display: flex; align-items: center; justify-content: center; background: #f0f0f0; color: var(--text-dark); border-radius: 6px; font-size: 16px; cursor: pointer;">-</button>
                <span style="font-weight: bold; min-width: 20px; text-align: center;">{{ item.quantity }}</span>
                <button @click="store.addToCart(item)" style="width: 28px; height: 28px; padding: 0; display: flex; align-items: center; justify-content: center; background: var(--primary-color); color: white; border-radius: 6px; font-size: 16px; cursor: pointer;">+</button>
              </div>

                           <!-- ПЛАШКА АКЦИИ ДЛЯ ЭТОГО ТОВАРА -->
              <div v-if="item.quantity === 3" style="margin-top: 8px; display: inline-block; background: #e6e6fa; color: var(--primary-hover); padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: bold;">
                🎁 Подарок: 1 шт. бесплатно!
              </div>
              <div v-else-if="item.quantity > 3" style="margin-top: 8px; display: inline-block; background: #f0f0f0; color: #777; padding: 4px 8px; border-radius: 6px; font-size: 12px;">
                Для акции нужно ровно 3 шт.
              </div>
            </div>
          </div>
          <div style="text-align: right;">
            <p style="font-weight: bold; font-size: 18px; margin-bottom: 5px;">{{ item.price * item.quantity }} ₽</p>
            <button @click="store.removeFromCart(item.id)" style="background: transparent; color: #d32f2f; padding: 5px; font-size: 12px; text-decoration: underline; cursor: pointer; border: none;">Удалить</button>
          </div>
        </div>

        <!-- БЛОК БОНУСОВ -->
        <div v-if="store.currentUser" style="margin-top: 20px; padding: 15px; background: var(--bg-color); border-radius: 8px;">
          <p>У вас доступно <b>{{ store.currentUser.bonusPoints }}</b> бонусных баллов.</p>
          
          <div style="display: flex; gap: 10px; margin-top: 10px;">
            <input 
              v-model="bonusToUse" 
              type="number" 
              placeholder="Сколько списать?" 
              style="width: 150px;" 
              :max="store.currentUser.bonusPoints"
            />
            <button @click="applyBonuses" style="background: var(--primary-hover); cursor: pointer;">Списать</button>
          </div>
          <p v-if="bonusMessage" :style="{ color: isError ? '#d32f2f' : 'var(--primary-hover)', fontSize: '14px', marginTop: '5px' }">
            {{ bonusMessage }}
          </p>
        </div>
        <div v-else style="margin-top: 20px; padding: 15px; background: #f9f9f9; border-radius: 8px; font-size: 14px;">
          <router-link to="/profile" style="color: var(--primary-color);">Войдите в профиль</router-link>, чтобы списывать и копить бонусы.
        </div>

        <!-- ИТОГОВАЯ СУММА -->
        <div style="margin-top: 30px; text-align: right;">
          
          <!-- Показываем, сколько начислим -->
          <p v-if="store.currentUser" style="color: var(--primary-hover); font-size: 14px; font-weight: bold; margin-bottom: 10px;">
            За этот заказ вы получите +{{ pointsToEarn }} бонусов!
          </p>

          <h3 style="font-size: 24px; margin-bottom: 20px;">
            Итого к оплате: 
            <span v-if="discount > 0" style="text-decoration: line-through; color: #aaa; font-size: 18px; margin-right: 10px;">{{ store.cartTotal }} ₽</span>
            <span style="color: var(--primary-hover);">{{ finalTotal }} ₽</span>
          </h3>
          <button @click="handleCheckout" :disabled="!store.currentUser" style="padding: 15px 40px; font-size: 18px; opacity: 0.5; cursor: pointer;"
            :style="{ opacity: store.currentUser ? 1 : 0.5 }"
          >
            Оформить заказ
          </button>
          <p v-if="!store.currentUser" style="font-size: 12px; color: red; margin-top: 10px;">*Для оформления заказа нужно войти в профиль</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from '../store'

const store = useStore()

const bonusToUse = ref('')
const bonusMessage = ref('')
const isError = ref(false)
const discount = ref(0)

const isSuccess = ref(false)
const earnedPoints = ref(0)

const finalTotal = computed(() => {
  return Math.max(0, store.cartTotal - discount.value)
})

const pointsToEarn = computed(() => {
  return Math.floor(finalTotal.value * 0.05)
})

const applyBonuses = () => {
  const amount = Number(bonusToUse.value)
  isError.value = false
  
  if (!amount || amount <= 0) {
    bonusMessage.value = 'Введите положительное число'
    isError.value = true
    return
  }
  
  if (amount > store.currentUser.bonusPoints) {
    bonusMessage.value = `У вас только ${store.currentUser.bonusPoints} баллов!`
    isError.value = true
    return
  }

  if (amount > store.cartTotal) {
    bonusMessage.value = 'Нельзя списать больше суммы заказа'
    isError.value = true
    return
  }
  
  const success = store.useBonuses(amount)
  if (success) {
    discount.value += amount
    bonusMessage.value = `Успешно списано ${amount} баллов!`
    bonusToUse.value = ''
  }
}

const handleCheckout = () => {
  const used = discount.value; 
  const pointsForThisOrder = pointsToEarn.value 
  
  const success = store.checkout(finalTotal.value, used)
  
  if (success) {
    earnedPoints.value = pointsForThisOrder 
    isSuccess.value = true
    discount.value = 0
    bonusMessage.value = ''
  }
}
</script>