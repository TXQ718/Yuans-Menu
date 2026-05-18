<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { path: '/', label: '浏览食谱', emoji: '📖' },
  { path: '/my-orders', label: '我的订单', emoji: '📋' },
  { path: '/manage', label: '管理食谱', emoji: '✏️' },
  { path: '/orders/manage', label: '订单管理', emoji: '🔔' }
]
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <router-link to="/" class="app-header__brand">
        <span class="app-header__icon">🍳</span>
        <span class="app-header__title">小厨房 · 爱心食谱</span>
      </router-link>
      <nav class="app-header__nav" aria-label="主导航">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="app-header__link"
          :class="{ 'app-header__link--active': route.path === item.path }"
        >
          <span class="app-header__link-emoji">{{ item.emoji }}</span>
          <span class="app-header__link-label">{{ item.label }}</span>
        </router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: linear-gradient(to bottom, var(--color-paper), var(--color-cream));
  border-bottom: 1px solid var(--color-paper-dark);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(8px);
}

.app-header__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-md) var(--space-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
}

.app-header__brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  text-decoration: none;
  flex-shrink: 0;
}

.app-header__icon {
  font-size: 1.6rem;
}

.app-header__title {
  font-family: var(--font-handwritten);
  font-size: var(--text-xl);
  color: var(--color-deep-brown);
  letter-spacing: 0.03em;
}

.app-header__nav {
  display: flex;
  gap: var(--space-xs);
}

.app-header__link {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: var(--space-xs) var(--space-md);
  border-radius: 20px;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--color-brown-light);
  text-decoration: none;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.app-header__link:hover {
  color: var(--color-terracotta);
  background: var(--color-paper-dark);
}

.app-header__link--active {
  color: var(--color-terracotta);
  background: var(--color-rose-light);
  font-weight: 500;
}

.app-header__link-emoji {
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .app-header__inner {
    flex-direction: column;
    gap: var(--space-sm);
    padding: var(--space-sm) var(--space-md);
  }

  .app-header__link-label {
    display: none;
  }

  .app-header__link {
    padding: var(--space-xs) var(--space-sm);
    font-size: 1.1rem;
  }
}
</style>
