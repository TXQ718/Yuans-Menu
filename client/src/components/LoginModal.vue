<script setup>
import { ref } from 'vue'
import api from '@/composables/useApi'

const emit = defineEmits(['success'])
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  if (!password.value.trim()) return
  loading.value = true
  error.value = ''
  try {
    const data = await api.post('/auth/login', { password: password.value })
    localStorage.setItem('admin_token', data.token)
    emit('success')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-overlay">
    <div class="login-card">
      <div class="login-icon">🔐</div>
      <h2 class="login-title">管理员验证</h2>
      <p class="login-desc">输入密码进入管理页面</p>
      <form @submit.prevent="handleLogin" class="login-form">
        <input
          v-model="password"
          type="password"
          placeholder="请输入密码"
          class="login-input"
          autofocus
        />
        <p v-if="error" class="login-error">{{ error }}</p>
        <button type="submit" class="btn-primary login-btn" :disabled="loading">
          {{ loading ? '验证中...' : '确认' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-overlay {
  position: fixed;
  inset: 0;
  background: var(--color-cream);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: var(--space-md);
}

.login-card {
  text-align: center;
  max-width: 360px;
  width: 100%;
  padding: var(--space-2xl);
  background: var(--color-paper);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-modal);
  border: 1px solid var(--color-paper-dark);
}

.login-icon {
  font-size: 2.5rem;
  margin-bottom: var(--space-md);
}

.login-title {
  font-family: var(--font-handwritten);
  font-size: var(--text-xl);
  font-weight: 400;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-xs);
}

.login-desc {
  font-size: var(--text-sm);
  color: var(--color-brown-muted);
  margin-bottom: var(--space-xl);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.login-input {
  width: 100%;
  text-align: center;
  font-size: var(--text-lg);
  padding: var(--space-md);
  border-radius: var(--radius-md);
}

.login-error {
  font-size: var(--text-sm);
  color: var(--color-error);
}

.login-btn {
  width: 100%;
  padding: var(--space-md);
}
</style>
