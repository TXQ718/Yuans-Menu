<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: { type: Boolean, required: true },
  recipeName: { type: String, default: '' }
})

const emit = defineEmits(['close', 'submit'])

const requesterName = ref('宝宝')
const message = ref('')
const submitting = ref(false)

function handleSubmit() {
  submitting.value = true
  emit('submit', {
    requester_name: requesterName.value,
    message: message.value
  })
}

function handleClose() {
  message.value = ''
  submitting.value = false
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="show" class="order-modal-overlay" @click.self="handleClose">
        <div class="order-modal modal-content">
          <div class="order-modal__header">
            <span class="order-modal__emoji">📋</span>
            <h3>点餐确认</h3>
          </div>
          <p class="order-modal__recipe">
            你想吃：<strong>{{ recipeName }}</strong>
          </p>

          <label class="order-modal__field">
            <span>你的名字</span>
            <input v-model="requesterName" type="text" placeholder="宝宝" maxlength="20" />
          </label>

          <label class="order-modal__field">
            <span>留言（选填）</span>
            <textarea
              v-model="message"
              placeholder="今天做这个给我吃好不好？"
              maxlength="200"
              rows="3"
            ></textarea>
          </label>

          <div class="order-modal__actions">
            <button class="btn-ghost" @click="handleClose" :disabled="submitting">再想想</button>
            <button class="btn-primary order-modal__submit" @click="handleSubmit" :disabled="submitting">
              <span v-if="submitting" class="order-modal__spinner" />
              {{ submitting ? '下单中...' : '✨ 下单啦！' }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.order-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(74, 55, 40, 0.3);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--space-md);
}

.order-modal {
  background: var(--color-paper);
  border-radius: var(--radius-xl);
  padding: var(--space-2xl);
  max-width: 440px;
  width: 100%;
  box-shadow: var(--shadow-modal);
  border: 1px solid var(--color-paper-dark);
}

.order-modal__header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.order-modal__emoji {
  font-size: 1.5rem;
}

.order-modal__header h3 {
  font-family: var(--font-handwritten);
  font-size: var(--text-xl);
  font-weight: 400;
  color: var(--color-deep-brown);
}

.order-modal__recipe {
  font-family: var(--font-serif);
  color: var(--color-brown-light);
  font-size: var(--text-base);
  margin-bottom: var(--space-xl);
  padding: var(--space-md);
  background: var(--color-cream);
  border-radius: var(--radius-md);
}

.order-modal__field {
  display: block;
  margin-bottom: var(--space-lg);
}

.order-modal__field span {
  display: block;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--color-brown-light);
  margin-bottom: var(--space-xs);
  font-weight: 500;
}

.order-modal__field input,
.order-modal__field textarea {
  width: 100%;
}

.order-modal__actions {
  display: flex;
  gap: var(--space-md);
  justify-content: flex-end;
  margin-top: var(--space-xl);
}

.order-modal__actions button {
  white-space: nowrap;
}

.order-modal__submit {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  min-width: 120px;
  justify-content: center;
}

.order-modal__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
