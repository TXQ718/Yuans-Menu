<template>
  <div class="hand-drawn-divider">
    <svg width="100%" height="12" viewBox="0 0 400 12" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 6 Q 30 3, 60 6 T 120 6 T 180 6 T 240 6 T 300 6 T 360 6 T 400 6"
            stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"
            opacity="0.5" />
    </svg>
  </div>
</template>

<style scoped>
.hand-drawn-divider {
  color: var(--color-divider);
  padding: var(--space-sm) 0;
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.hand-drawn-divider::before,
.hand-drawn-divider::after {
  content: '·';
  color: var(--color-soft-rose);
  font-size: var(--text-lg);
  line-height: 1;
}
</style>
