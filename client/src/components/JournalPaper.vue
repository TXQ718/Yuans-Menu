<script setup>
defineProps({
  padded: { type: Boolean, default: true },
  hover: { type: Boolean, default: false }
})
</script>

<template>
  <div class="journal-paper" :class="{ 'journal-paper--padded': padded, 'journal-paper--hover': hover }">
    <slot />
  </div>
</template>

<style scoped>
.journal-paper {
  background: var(--color-paper);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  border: 1px solid var(--color-paper-dark);
  position: relative;
  overflow: hidden;
}

.journal-paper::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4c5b5' fill-opacity='0.03'%3E%3Ccircle cx='20' cy='20' r='0.5'/%3E%3C/g%3E%3C/svg%3E");
  pointer-events: none;
  border-radius: inherit;
}

.journal-paper--padded {
  padding: var(--space-xl);
}

.journal-paper--hover {
  transition: all var(--transition-normal);
  cursor: pointer;
}

.journal-paper--hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

@media (max-width: 640px) {
  .journal-paper--padded {
    padding: var(--space-lg);
  }
}
</style>
