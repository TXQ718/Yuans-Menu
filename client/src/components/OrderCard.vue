<script setup>
import { computed } from 'vue'
import JournalPaper from './JournalPaper.vue'

const props = defineProps({
  order: { type: Object, required: true },
  manage: { type: Boolean, default: false }
})

defineEmits(['updateStatus', 'cancel', 'delete'])

const statusConfig = computed(() => {
  const map = {
    pending:    { label: '等待中', emoji: '⏳', color: 'var(--color-caramel)', bg: '#FEF3EA' },
    accepted:   { label: '已接单', emoji: '👨‍🍳', color: 'var(--color-terracotta)', bg: '#FDE8D8' },
    completed:  { label: '已完成', emoji: '✅', color: 'var(--color-sage)', bg: 'var(--color-sage-light)' },
    cancelled:  { label: '已取消', emoji: '❌', color: 'var(--color-brown-muted)', bg: 'var(--color-paper-dark)' }
  }
  return map[props.order.status] || map.pending
})

const timeAgo = computed(() => {
  const d = new Date(props.order.created_at + 'Z')
  const now = new Date()
  const diff = Math.floor((now - d) / 1000)
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`
  if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`
  return d.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
})
</script>

<template>
  <JournalPaper class="order-card" :class="{ 'order-card--manage': manage }">
    <div class="order-card__header">
      <div class="order-card__recipe-info">
        <div class="order-card__image-wrap">
          <img
            v-if="order.cover_image"
            :src="`/uploads/${order.cover_image}`"
            :alt="order.recipe_name"
            class="order-card__image"
          />
          <span v-else class="order-card__image-emoji">🍽️</span>
        </div>
        <div>
          <h4 class="order-card__recipe-name">{{ order.recipe_name }}</h4>
          <span v-if="manage" class="order-card__requester">来自：{{ order.requester_name }}</span>
        </div>
      </div>
      <span
        class="order-card__status"
        :style="{ color: statusConfig.color, background: statusConfig.bg }"
      >
        {{ statusConfig.emoji }} {{ statusConfig.label }}
      </span>
    </div>

    <div v-if="order.message" class="order-card__message">
      💬 "{{ order.message }}"
    </div>

    <div class="order-card__footer">
      <span class="order-card__time">{{ timeAgo }}</span>
      <div v-if="manage" class="order-card__actions">
        <button
          v-if="order.status === 'pending'"
          class="btn-primary btn-sm"
          @click="$emit('updateStatus', order.id, 'accepted')"
        >接受</button>
        <button
          v-if="order.status === 'pending' || order.status === 'accepted'"
          class="btn-primary btn-sm"
          @click="$emit('updateStatus', order.id, 'completed')"
        >完成</button>
        <button
          v-if="order.status === 'pending' || order.status === 'accepted'"
          class="btn-ghost btn-sm"
          @click="$emit('updateStatus', order.id, 'cancelled')"
        >取消</button>
        <button
          v-if="order.status === 'cancelled' || order.status === 'completed'"
          class="btn-danger btn-sm"
          @click="$emit('delete', order.id)"
        >删除</button>
      </div>
      <button
        v-if="!manage && order.status === 'pending'"
        class="btn-danger btn-sm"
        @click="$emit('cancel', order.id)"
      >取消订单</button>
      <button
        v-if="!manage && (order.status === 'cancelled' || order.status === 'completed')"
        class="btn-danger btn-sm"
        @click="$emit('delete', order.id)"
      >删除</button>
    </div>
  </JournalPaper>
</template>

<style scoped>
.order-card {
  margin-bottom: var(--space-lg);
}

.order-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.order-card__recipe-info {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.order-card__image-wrap {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-paper-dark);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.order-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.order-card__image-emoji {
  font-size: 1.5rem;
}

.order-card__recipe-name {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-deep-brown);
  margin-bottom: 2px;
}

.order-card__requester {
  font-size: var(--text-sm);
  color: var(--color-brown-muted);
}

.order-card__status {
  font-size: var(--text-xs);
  font-family: var(--font-sans);
  padding: 2px 10px;
  border-radius: 20px;
  white-space: nowrap;
  flex-shrink: 0;
}

.order-card__message {
  font-family: var(--font-serif);
  font-size: var(--text-sm);
  color: var(--color-brown-light);
  background: var(--color-cream);
  border-radius: var(--radius-md);
  padding: var(--space-sm) var(--space-md);
  margin-bottom: var(--space-md);
  line-height: 1.6;
  font-style: italic;
}

.order-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.order-card__time {
  font-size: var(--text-xs);
  color: var(--color-brown-muted);
}

.order-card__actions {
  display: flex;
  gap: var(--space-sm);
}
</style>
