<script setup>
import { computed } from 'vue'
import TagBadge from './TagBadge.vue'
import JournalPaper from './JournalPaper.vue'

const props = defineProps({
  recipe: { type: Object, required: true },
  showActions: { type: Boolean, default: false },
  manage: { type: Boolean, default: false }
})

defineEmits(['edit', 'delete'])

const coverUrl = computed(() => {
  if (props.recipe.cover_image) return `/uploads/${props.recipe.cover_image}`
  return ''
})

const displayTags = computed(() => {
  return props.recipe.tags?.slice(0, 3) || []
})
</script>

<template>
  <JournalPaper :hover="!manage" class="recipe-card">
    <router-link :to="`/recipe/${recipe.id}`" class="recipe-card__link" :class="{ 'no-click': manage }">
      <div class="recipe-card__image-wrapper">
        <img
          v-if="coverUrl"
          :src="coverUrl"
          :alt="recipe.name"
          class="recipe-card__image"
        />
        <div v-else class="recipe-card__placeholder">
          <span class="recipe-card__placeholder-emoji">🍽️</span>
        </div>
        <div class="recipe-card__image-overlay" />
      </div>
      <div class="recipe-card__body">
        <h3 class="recipe-card__name">{{ recipe.name }}</h3>
        <p v-if="recipe.description" class="recipe-card__desc">{{ recipe.description }}</p>
        <div v-if="displayTags.length" class="recipe-card__tags">
          <TagBadge v-for="tag in displayTags" :key="tag" :label="tag" />
        </div>
      </div>
    </router-link>
    <div v-if="showActions" class="recipe-card__actions">
      <button class="btn-ghost btn-sm" @click="$emit('edit', recipe)">编辑</button>
      <button class="btn-danger btn-sm" @click="$emit('delete', recipe)">删除</button>
    </div>
  </JournalPaper>
</template>

<style scoped>
.recipe-card {
  overflow: hidden;
  padding: 0 !important;
}

.recipe-card__link {
  text-decoration: none;
  color: inherit;
  display: block;
}
.recipe-card__link.no-click {
  pointer-events: none;
}

.recipe-card__image-wrapper {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--color-paper-dark);
}

.recipe-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.recipe-card:hover .recipe-card__image {
  transform: scale(1.04);
}

.recipe-card__image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(74, 55, 40, 0.08), transparent 40%);
  pointer-events: none;
}

.recipe-card__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-rose-light), var(--color-sage-light));
}

.recipe-card__placeholder-emoji {
  font-size: 2.5rem;
  opacity: 0.6;
}

.recipe-card__body {
  padding: var(--space-lg);
}

.recipe-card__name {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-xs);
}

.recipe-card__desc {
  font-size: var(--text-sm);
  color: var(--color-brown-muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.recipe-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: var(--space-md);
}

.recipe-card__actions {
  display: flex;
  gap: var(--space-sm);
  padding: 0 var(--space-lg) var(--space-lg);
}
</style>
