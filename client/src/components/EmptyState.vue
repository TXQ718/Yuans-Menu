<script setup>
defineProps({
  emoji: { type: String, default: '🍳' },
  title: { type: String, default: '还没有内容哦～' },
  description: { type: String, default: '' }
})
</script>

<template>
  <div class="empty-state">
    <div class="empty-state__emoji">{{ emoji }}</div>
    <h3 class="empty-state__title">{{ title }}</h3>
    <p v-if="description" class="empty-state__desc">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: var(--space-2xl) var(--space-xl);
}

.empty-state__emoji {
  font-size: 3.5rem;
  margin-bottom: var(--space-md);
  animation: gentle-bounce 2s ease-in-out infinite;
}

.empty-state__title {
  font-family: var(--font-handwritten);
  font-size: var(--text-xl);
  color: var(--color-brown-light);
  font-weight: 400;
  margin-bottom: var(--space-sm);
}

.empty-state__desc {
  font-family: var(--font-serif);
  color: var(--color-brown-muted);
  font-size: var(--text-sm);
  line-height: 1.6;
}

@keyframes gentle-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
</style>
