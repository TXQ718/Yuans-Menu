<script setup>
import { ref, computed, onMounted } from 'vue'
import { useOrderStore } from '@/stores/orders'
import OrderCard from '@/components/OrderCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const orderStore = useOrderStore()
const activeTab = ref('pending')

onMounted(() => { orderStore.fetchAll() })

const tabs = [
  { key: 'pending', label: '⏳ 进行中' },
  { key: 'completed', label: '✅ 已完成' },
  { key: 'cancelled', label: '❌ 已取消' }
]

const filteredOrders = computed(() => {
  return orderStore.orders.filter(o => o.status === activeTab.value || activeTab.value === 'pending' && (o.status === 'pending' || o.status === 'accepted'))
})

const statusLabel = (s) => ({ pending: '进行中', accepted: '进行中', completed: '已完成', cancelled: '已取消' }[s] || s)

const countForTab = (key) => {
  if (key === 'pending') return orderStore.orders.filter(o => o.status === 'pending' || o.status === 'accepted').length
  return orderStore.orders.filter(o => o.status === key).length
}

async function handleCancel(id) {
  await orderStore.updateStatus(id, 'cancelled')
}

async function handleDelete(id) {
  await orderStore.cancel(id)
}
</script>

<template>
  <div class="my-orders-page">
    <h1 class="my-orders-title">我的订单</h1>

    <div class="my-orders-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="my-orders-tab"
        :class="{ 'my-orders-tab--active': activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }} ({{ countForTab(tab.key) }})
      </button>
    </div>

    <div v-if="filteredOrders.length" class="my-orders-list">
      <OrderCard
        v-for="order in filteredOrders"
        :key="order.id"
        :order="order"
        @cancel="handleCancel"
        @delete="handleDelete"
      />
    </div>

    <EmptyState
      v-else
      emoji="📋"
      title="还没有订单"
      description="去浏览食谱，点一道喜欢的菜吧！"
    />
  </div>
</template>

<style scoped>
.my-orders-page {
  max-width: 640px;
  margin: 0 auto;
}

.my-orders-title {
  font-family: var(--font-handwritten);
  font-size: var(--text-2xl);
  font-weight: 400;
  text-align: center;
  margin-bottom: var(--space-xl);
  color: var(--color-deep-brown);
}

.my-orders-tabs {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-2xl);
  justify-content: center;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.my-orders-tab {
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  white-space: nowrap;
  padding: var(--space-xs) var(--space-lg);
  border-radius: 20px;
  border: 1.5px solid var(--color-divider);
  background: var(--color-paper);
  color: var(--color-brown-light);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.my-orders-tab:hover { border-color: var(--color-terracotta); color: var(--color-terracotta); }

.my-orders-tab--active {
  background: var(--color-terracotta);
  color: #fff;
  border-color: var(--color-terracotta);
}

@media (max-width: 400px) {
  .my-orders-tab {
    font-size: var(--text-xs);
    padding: var(--space-xs) var(--space-sm);
  }
}
</style>
