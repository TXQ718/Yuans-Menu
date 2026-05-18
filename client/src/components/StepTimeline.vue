<script setup>
defineProps({
  steps: { type: Array, required: true }
})
</script>

<template>
  <div class="step-timeline">
    <div v-for="(step, i) in steps" :key="i" class="step-item">
      <div class="step-item__marker">
        <span class="step-item__number">{{ i + 1 }}</span>
      </div>
      <div class="step-item__content">
        <p class="step-item__text">{{ step.text }}</p>
        <img
          v-if="step.image"
          :src="step.image"
          :alt="`步骤 ${i + 1}`"
          class="step-item__image"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.step-timeline {
  padding-left: var(--space-sm);
}

.step-item {
  display: flex;
  gap: var(--space-lg);
  position: relative;
}

.step-item:not(:last-child) {
  padding-bottom: var(--space-lg);
}

.step-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 14px;
  top: 32px;
  width: 0;
  height: calc(100% - 16px);
  border-left: 2px dashed var(--color-divider);
}

.step-item__marker {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--color-terracotta);
  background: var(--color-cream);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.step-item__number {
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-terracotta);
}

.step-item__content {
  flex: 1;
  min-width: 0;
}

.step-item__text {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  color: var(--color-deep-brown);
  line-height: 1.8;
}

.step-item__image {
  margin-top: var(--space-md);
  border-radius: var(--radius-md);
  max-width: 300px;
}
</style>
