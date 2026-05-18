<script setup>
defineProps({
  show: { type: Boolean, required: true },
  title: { type: String, default: '温馨提醒' },
  message: { type: String, required: true },
  confirmText: { type: String, default: '确认' },
  cancelText: { type: String, default: '取消' },
  danger: { type: Boolean, default: false }
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="show" class="confirm-overlay" @click.self="emit('cancel')">
        <div class="confirm-dialog modal-content">
          <h3 class="confirm-dialog__title">{{ title }}</h3>
          <p class="confirm-dialog__message">{{ message }}</p>
          <div class="confirm-dialog__actions">
            <button class="btn-ghost" @click="emit('cancel')">{{ cancelText }}</button>
            <button
              :class="danger ? 'btn-danger' : 'btn-primary'"
              @click="emit('confirm')"
            >{{ confirmText }}</button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(74, 55, 40, 0.25);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--space-md);
}

.confirm-dialog {
  background: var(--color-paper);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  max-width: 400px;
  width: 100%;
  box-shadow: var(--shadow-modal);
  border: 1px solid var(--color-paper-dark);
}

.confirm-dialog__title {
  font-family: var(--font-handwritten);
  font-size: var(--text-lg);
  font-weight: 400;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-md);
}

.confirm-dialog__message {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  color: var(--color-brown-light);
  line-height: 1.7;
  margin-bottom: var(--space-xl);
}

.confirm-dialog__actions {
  display: flex;
  gap: var(--space-md);
  justify-content: flex-end;
}
</style>
