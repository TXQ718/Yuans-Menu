<script setup>
defineProps({
  ingredients: { type: Array, required: true }
})
</script>

<template>
  <ul class="ingredient-list">
    <li v-for="(item, i) in ingredients" :key="i" class="ingredient-item">
      <span class="ingredient-item__marker" />
      <span class="ingredient-item__name">{{ item.name }}</span>
      <span class="ingredient-item__dots" />
      <span class="ingredient-item__amount">{{ item.amount }}</span>
    </li>
  </ul>
</template>

<style scoped>
.ingredient-list {
  list-style: none;
  padding: 0;
}

.ingredient-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) 0;
  font-family: var(--font-serif);
  font-size: var(--text-base);
  color: var(--color-deep-brown);
}

.ingredient-item__marker {
  flex-shrink: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--color-terracotta);
  background: transparent;
  transition: all var(--transition-fast);
}

.ingredient-item:hover .ingredient-item__marker {
  background: var(--color-terracotta);
  transform: scale(1.2);
}

.ingredient-item__name {
  flex-shrink: 0;
  font-weight: 500;
}

.ingredient-item__dots {
  flex: 1;
  border-bottom: 1.5px dotted var(--color-divider);
  min-width: 20px;
  align-self: flex-end;
  margin-bottom: 4px;
}

.ingredient-item__amount {
  flex-shrink: 0;
  color: var(--color-brown-muted);
  font-size: var(--text-sm);
}
</style>
