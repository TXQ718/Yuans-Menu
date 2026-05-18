<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRecipeStore } from '@/stores/recipes'
import RecipeCard from '@/components/RecipeCard.vue'
import TagBadge from '@/components/TagBadge.vue'
import EmptyState from '@/components/EmptyState.vue'

const recipeStore = useRecipeStore()
const activeTag = ref(null)

onMounted(() => {
  recipeStore.fetchAll()
})

const allTags = computed(() => {
  const set = new Set()
  recipeStore.recipes.forEach(r => r.tags?.forEach(t => set.add(t)))
  return ['全部', ...set]
})

const filteredRecipes = computed(() => {
  if (!activeTag.value || activeTag.value === '全部') return recipeStore.recipes
  return recipeStore.recipes.filter(r => r.tags?.includes(activeTag.value))
})
</script>

<template>
  <div class="browser-page">
    <section class="browser-hero">
      <h1 class="browser-hero__title">今天想吃什么？</h1>
      <p class="browser-hero__subtitle">选一道你喜欢的，我来做给你吃 ❤️</p>
    </section>

    <div class="browser-tags">
      <button
        v-for="tag in allTags"
        :key="tag"
        class="browser-tag"
        :class="{ 'browser-tag--active': activeTag === tag || (tag === '全部' && !activeTag) }"
        @click="activeTag = tag === '全部' ? null : tag"
      >
        {{ tag === '全部' ? '🥘 全部' : tag }}
      </button>
    </div>

    <transition-group
      v-if="filteredRecipes.length"
      tag="div"
      name="list"
      class="browser-grid"
    >
      <RecipeCard
        v-for="recipe in filteredRecipes"
        :key="recipe.id"
        :recipe="recipe"
        class="browser-grid__item"
      />
    </transition-group>

    <EmptyState
      v-else-if="!recipeStore.loading"
      emoji="📖"
      title="还没有食谱哦～"
      description="去管理页面添加第一份食谱吧！"
    />
  </div>
</template>

<style scoped>
.browser-hero {
  text-align: center;
  padding: var(--space-xl) 0 var(--space-lg);
}

.browser-hero__title {
  font-family: var(--font-handwritten);
  font-size: var(--text-3xl);
  font-weight: 400;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-sm);
  letter-spacing: 0.04em;
}

.browser-hero__subtitle {
  font-family: var(--font-serif);
  font-size: var(--text-base);
  color: var(--color-brown-muted);
}

.browser-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  justify-content: center;
  margin-bottom: var(--space-2xl);
  padding: 0 var(--space-md);
}

.browser-tag {
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  padding: var(--space-xs) var(--space-lg);
  border-radius: 20px;
  border: 1.5px solid var(--color-divider);
  background: var(--color-paper);
  color: var(--color-brown-light);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.browser-tag:hover {
  border-color: var(--color-terracotta);
  color: var(--color-terracotta);
}

.browser-tag--active {
  background: var(--color-terracotta);
  color: #fff;
  border-color: var(--color-terracotta);
}

.browser-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-xl);
}

.browser-grid__item {
  transition: all var(--transition-normal);
}

@media (max-width: 640px) {
  .browser-hero__title {
    font-size: var(--text-2xl);
  }
  .browser-grid {
    grid-template-columns: 1fr;
    gap: var(--space-lg);
  }
}
</style>
