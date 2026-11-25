<template>
  <div class="card" style="max-width: 900px; margin: 0 auto;">
    
    <!-- ФОРМА ВХОДА -->
    <div v-if="!store.isAdmin" style="text-align: center; padding: 40px 0;">
      <h2>Вход для сотрудников</h2>
      <p style="color: var(--text-light); margin-bottom: 20px;">Доступ только для администраторов аптеки</p>
      
      <div style="display: flex; flex-direction: column; gap: 15px; max-width: 300px; margin: 0 auto;">
        <!-- Привязка v-model к переменным login и password -->
        <input v-model="login" type="text" placeholder="Логин" />
        <input v-model="password" type="password" placeholder="Пароль" />
        
        <!-- Кнопка вызывает функцию handleLogin -->
        <button @click="handleLogin" style="padding: 12px; font-size: 16px;">Войти</button>
        
        <p v-if="error" style="color: #d32f2f; font-size: 14px;">Неверный логин или пароль</p>
        <p style="font-size: 12px; color: #999; margin-top: 10px;">Логин: admin | Пароль: 1234</p>
      </div>
    </div>

    <!-- ПАНЕЛЬ АДМИНИСТРАТОРА (если вошли) -->
    <div v-else>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h2>Панель управления</h2>
        <button @click="store.logoutAdmin" style="background: #ffcdd2; color: #d32f2f;">Выйти</button>
      </div>

      <h3 style="margin-bottom: 15px;">{{ editingId ? 'Редактировать товар' : 'Добавить новый товар' }}</h3>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <input v-model="form.name" type="text" placeholder="Название лекарства" />
        <input v-model="form.price" type="number" placeholder="Цена (₽)" />
        <select v-model="form.category">
          <option value="Витамины">Витамины</option>
          <option value="Лекарства">Лекарства</option>
          <option value="Средства защиты">Средства защиты</option>
          <option value="Травы">Травы</option>
        </select>
        <input v-model="form.image" type="text" placeholder="Ссылка на фото (URL)" />
        <textarea v-model="form.description" placeholder="Описание товара..." style="grid-column: span 2; height: 100px; padding: 10px; border-radius: 8px; border: 1px solid var(--primary-color); outline: none; resize: vertical;"></textarea>
        
        <div style="grid-column: span 2; display: flex; gap: 10px;">
          <button @click="saveProduct" style="flex: 1; padding: 12px; font-size: 16px;">
            {{ editingId ? 'Сохранить изменения' : 'Добавить в каталог' }}
          </button>
          <button v-if="editingId" @click="cancelEdit" style="background: #ccc; color: #333;">Отмена</button>
        </div>
      </div>

      <!-- ТАБЛИЦА ТОВАРОВ -->
      <h3 style="margin: 40px 0 15px 0;">Текущий ассортимент</h3>
      <table style="width: 100%; border-collapse: collapse; text-align: left;">
        <thead>
          <tr style="background: var(--bg-color);">
            <th style="padding: 10px;">Фото</th>
            <th style="padding: 10px;">Название</th>
            <th style="padding: 10px;">Цена</th>
            <th style="padding: 10px;">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in store.products" :key="p.id" style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px;">
              <div style="width: 40px; height: 40px; border-radius: 8px; overflow: hidden; background: #f0f0f0;">
                <img v-if="p.image" :src="p.image" style="width: 100%; height: 100%; object-fit: cover;" />
              </div>
            </td>
            <td style="padding: 10px;">{{ p.name }}</td>
            <td style="padding: 10px;">{{ p.price }} ₽</td>
            <td style="padding: 10px;">
              <button @click="startEdit(p)" style="padding: 5px 10px; font-size: 12px; background: #e6e6fa; color: var(--primary-hover);">Изменить</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useStore } from '../store'

const store = useStore()

// Переменные для формы входа
const login = ref('')
const password = ref('')
const error = ref(false)

// Функция входа (проверяет данные через store)
const handleLogin = () => {
  const success = store.loginAdmin(login.value, password.value)
  if (!success) {
    error.value = true // Показываем ошибку, если неверно
  } else {
    error.value = false // Скрываем ошибку при успехе
  }
}

// Логика добавления/редактирования товаров
const editingId = ref(null) 

const form = reactive({
  name: '',
  price: '',
  category: 'Лекарства',
  image: '',
  description: ''
})

const resetForm = () => {
  form.name = ''
  form.price = ''
  form.category = 'Лекарства'
  form.image = ''
  form.description = ''
  editingId.value = null
}

const startEdit = (product) => {
  editingId.value = product.id
  form.name = product.name
  form.price = product.price
  form.category = product.category
  form.image = product.image
  form.description = product.description
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const cancelEdit = () => {
  resetForm()
}

const saveProduct = () => {
  if (!form.name || !form.price) {
    alert('Заполните название и цену!')
    return
  }

  if (editingId.value) {
    store.updateProduct({
      id: editingId.value,
      name: form.name,
      price: Number(form.price),
      category: form.category,
      image: form.image,
      description: form.description
    })
  } else {
    store.addProduct({
      name: form.name,
      price: Number(form.price),
      category: form.category,
      image: form.image,
      description: form.description
    })
  }
  
  resetForm()
}
</script>