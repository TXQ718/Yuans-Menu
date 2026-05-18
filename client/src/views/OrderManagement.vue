<script setup>
import { ref, computed } from 'vue'
import { useOrderStore } from '@/stores/orders'
import OrderCard from '@/components/OrderCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoginModal from '@/components/LoginModal.vue'

const orderStore = useOrderStore()
const activeTab = ref('pending')
const loggedIn = ref(!!localStorage.getItem('admin_token'))

if (loggedIn.value) orderStore.fetchAll()

const tabs = [
  { key: 'pending', label: '⏳ 待处理' },
  { key: 'accepted', label: '👨‍🍳 已接单' },
  { key: 'completed', label: '✅ 已完成' },
  { key: 'cancelled', label: '❌ 已取消' }
]

const filteredOrders = computed(() => {
  return orderStore.orders.filter(o => o.status === activeTab.value)
})

const countForTab = (key) => {
  return orderStore.orders.filter(o => o.status === key).length
}

async function handleUpdateStatus(id, status) {
  await orderStore.updateStatus(id, status)
}

async function handleCancel(id) {
  await orderStore.updateStatus(id, 'cancelled')
}

async function handleDelete(id) {
  await orderStore.cancel(id)
}
</script>

<template>
  <LoginModal v-if="!loggedIn" @success="loggedIn = true; orderStore.fetchAll()" />

  <div v-else class="order-mgmt-page">
    <div class="order-mgmt-header">
      <h1 class="order-mgmt-title">订单管理</h1>
      <span v-if="countForTab('pending')" class="order-mgmt-badge">
        {{ countForTab('pending') }} 个待处理
      </span>
    </div>

    <div class="order-mgmt-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="order-mgmt-tab"
        :class="{ 'order-mgmt-tab--active': activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
        <span class="order-mgmt-tab__count">{{ countForTab(tab.key) }}</span>
      </button>
    </div>

    <div v-if="filteredOrders.length" class="order-mgmt-list">
      <OrderCard
        v-for="order in filteredOrders"
        :key="order.id"
        :order="order"
        :manage="true"
        @update-status="handleUpdateStatus"
        @cancel="handleCancel"
        @delete="handleDelete"
      />
    </div>

    <EmptyState
      v-else
      emoji="🎉"
      title="没有订单"
      :description="activeTab === 'pending' ? '暂时还没有新的订单～' : '暂无此类订单'"
    />
  </div>
</template>

<style scoped>
.order-mgmt-page {
  max-width: 640px;
  margin: 0 auto;
}

.order-mgmt-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  justify-content: center;
  margin-bottom: var(--space-xl);
}

.order-mgmt-title {
  font-family: var(--font-handwritten);
  font-size: var(--text-2xl);
  font-weight: 400;
  color: var(--color-deep-brown);
}

.order-mgmt-badge {
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  background: var(--color-caramel);
  color: #fff;
  padding: 2px 10px;
  border-radius: 20px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.order-mgmt-tabs {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-2xl);
  justify-content: center;
  flex-wrap: wrap;
}

.order-mgmt-tab {
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  padding: var(--space-xs) var(--space-lg);
  border-radius: 20px;
  border: 1.5px solid var(--color-divider);
  background: var(--color-paper);
  color: var(--color-brown-light);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 6px;
}

.order-mgmt-tab:hover { border-color: var(--color-terracotta); color: var(--color-terracotta); }

.order-mgmt-tab--active {
  background: var(--color-terracotta);
  color: #fff;
  border-color: var(--color-terracotta);
}

.order-mgmt-tab__count {
  font-weight: 700;
  font-size: var(--text-xs);
}
</style>
