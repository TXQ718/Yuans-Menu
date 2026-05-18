<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipeStore } from '@/stores/recipes'
import { useOrderStore } from '@/stores/orders'
import JournalPaper from '@/components/JournalPaper.vue'
import IngredientList from '@/components/IngredientList.vue'
import StepTimeline from '@/components/StepTimeline.vue'
import HandDrawnDivider from '@/components/HandDrawnDivider.vue'
import TagBadge from '@/components/TagBadge.vue'
import OrderModal from '@/components/OrderModal.vue'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const router = useRouter()
const recipeStore = useRecipeStore()
const orderStore = useOrderStore()
const showOrderModal = ref(false)
const orderSuccess = ref(false)

async function loadRecipe(id) {
  recipeStore.currentRecipe = null
  recipeStore.loading = true
  await recipeStore.fetchOne(id)
  if (!recipeStore.currentRecipe) router.replace('/')
}

onMounted(() => loadRecipe(route.params.id))
watch(() => route.params.id, (id) => { if (id) loadRecipe(id) })

const imageUrl = computed(() => {
  const img = recipeStore.currentRecipe?.cover_image
  return img ? `/uploads/${img}` : ''
})

async function placeOrder(data) {
  await orderStore.create({
    recipe_id: recipeStore.currentRecipe.id,
    requester_name: data.requester_name,
    message: data.message
  })
  showOrderModal.value = false
  orderSuccess.value = true
}
</script>

<template>
  <div class="detail-page" v-if="recipeStore.currentRecipe">
    <!-- Back -->
    <button class="detail-back" @click="router.back()">
      <span>←</span> 返回
    </button>

    <!-- Success Toast -->
    <transition name="page-fade">
      <div v-if="orderSuccess" class="detail-toast">
        <span>🎉</span> 下单成功！等着享受美味吧～
        <button class="detail-toast__close" @click="orderSuccess = false">✕</button>
      </div>
    </transition>

    <!-- Main Card -->
    <JournalPaper class="detail-card">
      <!-- Cover Image -->
      <div v-if="imageUrl" class="detail-cover">
        <img :src="imageUrl" :alt="recipeStore.currentRecipe.name" />
        <div class="detail-cover__overlay" />
      </div>
      <div v-else class="detail-cover detail-cover--placeholder">
        <span>🍽️</span>
      </div>

      <!-- Header -->
      <div class="detail-header">
        <h1 class="detail-name">{{ recipeStore.currentRecipe.name }}</h1>
        <p v-if="recipeStore.currentRecipe.description" class="detail-desc">
          {{ recipeStore.currentRecipe.description }}
        </p>
        <div v-if="recipeStore.currentRecipe.tags?.length" class="detail-tags">
          <TagBadge v-for="tag in recipeStore.currentRecipe.tags" :key="tag" :label="tag" />
        </div>
      </div>

      <!-- Ingredients -->
      <HandDrawnDivider />
      <section class="detail-section">
        <h2 class="detail-section__title">🥣 食材清单</h2>
        <IngredientList :ingredients="recipeStore.currentRecipe.ingredients" />
      </section>

      <!-- Steps -->
      <HandDrawnDivider />
      <section class="detail-section">
        <h2 class="detail-section__title">📝 烹饪步骤</h2>
        <StepTimeline :steps="recipeStore.currentRecipe.steps" />
      </section>

      <!-- Notes -->
      <template v-if="recipeStore.currentRecipe.notes">
        <HandDrawnDivider />
        <section class="detail-section">
          <h2 class="detail-section__title">💡 小贴士</h2>
          <p class="detail-notes">{{ recipeStore.currentRecipe.notes }}</p>
        </section>
      </template>
    </JournalPaper>

    <!-- Order Button -->
    <div class="detail-order-bar">
      <button class="btn-primary detail-order-btn" @click="showOrderModal = true">
        📋 我要点这个菜！
      </button>
    </div>

    <!-- Order Modal -->
    <OrderModal
      :show="showOrderModal"
      :recipe-name="recipeStore.currentRecipe.name"
      @close="showOrderModal = false"
      @submit="placeOrder"
    />
  </div>

  <div v-else-if="recipeStore.loading" class="detail-loading">
    <div class="detail-loading__spinner" />
    <span>正在加载食谱...</span>
  </div>

  <EmptyState
    v-else-if="!recipeStore.loading"
    emoji="🔍"
    title="食谱不存在"
    description="这个食谱可能已经被删除了哦～"
  />
</template>

<style scoped>
.detail-page {
  max-width: 720px;
  margin: 0 auto;
  padding-bottom: var(--space-2xl);
}

.detail-back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--color-brown-muted);
  background: none;
  border: none;
  padding: var(--space-sm) 0;
  margin-bottom: var(--space-md);
  transition: color var(--transition-fast);
}

.detail-back:hover { color: var(--color-terracotta); }

/* Toast */
.detail-toast {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-sage);
  color: #fff;
  padding: var(--space-md) var(--space-xl);
  border-radius: var(--radius-lg);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  box-shadow: var(--shadow-modal);
  z-index: 500;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  white-space: nowrap;
}

.detail-toast__close {
  background: none;
  border: none;
  color: rgba(255,255,255,0.7);
  font-size: var(--text-lg);
  padding: 0 0 0 var(--space-sm);
  line-height: 1;
}

/* Card */
.detail-card {
  padding: 0 !important;
  overflow: hidden;
}

/* Cover */
.detail-cover {
  position: relative;
  width: 100%;
  max-height: 400px;
  overflow: hidden;
  background: linear-gradient(135deg, var(--color-rose-light), var(--color-sage-light));
}

.detail-cover img {
  width: 100%;
  height: 100%;
  max-height: 400px;
  object-fit: cover;
}

.detail-cover__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 60%, var(--color-paper) 100%);
}

.detail-cover--placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  font-size: 4rem;
}

/* Header */
.detail-header {
  padding: var(--space-xl) var(--space-2xl) 0;
  text-align: center;
}

.detail-name {
  font-family: var(--font-serif);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-md);
}

.detail-desc {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  color: var(--color-brown-light);
  line-height: 1.8;
  max-width: 500px;
  margin: 0 auto;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  justify-content: center;
  margin-top: var(--space-lg);
}

/* Sections */
.detail-section {
  padding: 0 var(--space-2xl);
}

.detail-section__title {
  font-family: var(--font-serif);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-lg);
}

/* Notes */
.detail-notes {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  color: var(--color-brown-light);
  line-height: 1.9;
  padding: var(--space-lg);
  background: var(--color-cream);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--color-soft-rose);
}

/* Order Bar */
.detail-order-bar {
  position: sticky;
  bottom: var(--space-md);
  display: flex;
  justify-content: center;
  margin-top: var(--space-2xl);
  z-index: 50;
}

.detail-order-btn {
  padding: var(--space-md) var(--space-3xl);
  font-size: var(--text-lg);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-button);
  letter-spacing: 0.04em;
}

/* Loading */
.detail-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-3xl) var(--space-xl);
  gap: var(--space-lg);
  color: var(--color-brown-muted);
  font-family: var(--font-serif);
}

.detail-loading__spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--color-paper-dark);
  border-top-color: var(--color-terracotta);
  border-radius: 50%;
  animation: load-spin 0.7s linear infinite;
}

@keyframes load-spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 640px) {
  .detail-header {
    padding: var(--space-lg) var(--space-lg) 0;
  }
  .detail-section {
    padding: 0 var(--space-lg);
  }
  .detail-name { font-size: var(--text-2xl); }
  .detail-order-btn {
    width: calc(100% - var(--space-xl) * 2);
    text-align: center;
    justify-content: center;
  }
}
</style>
