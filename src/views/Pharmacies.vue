<template>
  <div>
    <h2>Наши аптеки</h2>
    <p style="color: var(--text-light); margin-bottom: 20px;">Система автоматически определила ваше местоположение. Ближайшие к вам аптеки выделены цветом.</p>
    
    <div style="display: grid; gap: 20px;">
      <div 
        v-for="pharmacy in pharmacies" 
        :key="pharmacy.id" 
        class="card" 
        :class="{ 'nearby': pharmacy.isNearby }"
        style="transition: 0.3s;"
      >
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h3 :style="{ color: pharmacy.isNearby ? 'var(--primary-hover)' : 'var(--text-dark)' }">
              {{ pharmacy.name }}
            </h3>
            <p style="margin: 10px 0;">Адрес: {{ pharmacy.address }}</p>
            <p>График работы: {{ pharmacy.hours }}</p>
          </div>
          <div v-if="pharmacy.isNearby" style="background: #e6e6fa; color: var(--primary-hover); padding: 5px 10px; border-radius: 8px; font-size: 12px; font-weight: bold;">
            Рядом с вами
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const pharmacies = ref([
  { id: 1, name: 'Аптека "Центральная"', address: 'ул. Ленина, д. 15', hours: 'Круглосуточно', isNearby: true },
  { id: 2, name: 'Аптека "Лавандовая"', address: 'пр. Мира, д. 42', hours: '08:00 - 22:00', isNearby: false },
  { id: 3, name: 'Аптека "У парка"', address: 'ул. Пушкина, д. 7', hours: '09:00 - 21:00', isNearby: true },
  { id: 4, name: 'Аптека "Здоровье"', address: 'ул. Гагарина, д. 3', hours: '08:00 - 20:00', isNearby: false },
])
</script>

<style scoped>
.nearby {
  border: 2px solid var(--primary-color);
  background: #fbfaff;
}
</style>