<script setup>
defineProps({
  label: { type: String, required: true },
  active: { type: Boolean, default: false }
})
</script>

<template>
  <span class="tag-badge" :class="{ 'tag-badge--active': active }">
    {{ label }}
  </span>
</template>

<style scoped>
.tag-badge {
  display: inline-block;
  padding: 2px 12px;
  font-size: var(--text-xs);
  font-family: var(--font-sans);
  color: var(--color-brown-light);
  background: var(--color-rose-light);
  border: 1px solid var(--color-soft-rose);
  border-radius: 20px;
  transform: rotate(-0.5deg);
  transition: all var(--transition-fast);
  user-select: none;
}

.tag-badge--active {
  background: var(--color-terracotta);
  color: #fff;
  border-color: var(--color-terracotta);
  transform: rotate(0deg);
}
</style>
