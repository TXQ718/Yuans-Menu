<script setup>
import { ref, onMounted } from 'vue'
import { useRecipeStore } from '@/stores/recipes'
import RecipeCard from '@/components/RecipeCard.vue'
import RecipeForm from '@/components/RecipeForm.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoginModal from '@/components/LoginModal.vue'

const recipeStore = useRecipeStore()
const showForm = ref(false)
const editingRecipe = ref(null)
const showConfirm = ref(false)
const deleteTarget = ref(null)
const loggedIn = ref(!!localStorage.getItem('admin_token'))

if (loggedIn.value) recipeStore.fetchAll()

function openCreate() {
  editingRecipe.value = null
  showForm.value = true
}

function openEdit(recipe) {
  editingRecipe.value = recipe
  showForm.value = true
}

function confirmDelete(recipe) {
  deleteTarget.value = recipe
  showConfirm.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  await recipeStore.delete(deleteTarget.value.id)
  showConfirm.value = false
  deleteTarget.value = null
}

async function handleSave({ formData, isEdit, id }) {
  try {
    if (isEdit) {
      await recipeStore.update(id, formData)
    } else {
      await recipeStore.create(formData)
    }
    showForm.value = false
  } catch (e) {
    alert('保存失败：' + e.message)
  }
}
</script>

<template>
  <LoginModal v-if="!loggedIn" @success="loggedIn = true; recipeStore.fetchAll()" />

  <div v-else class="manage-page">
    <div class="manage-header">
      <div>
        <h1 class="manage-title">食谱管理</h1>
        <p class="manage-subtitle">添加和编辑你的拿手好菜</p>
      </div>
      <button class="btn-primary manage-add-btn" @click="openCreate">+ 新建食谱</button>
    </div>

    <div v-if="recipeStore.recipes.length" class="manage-grid">
      <RecipeCard
        v-for="recipe in recipeStore.recipes"
        :key="recipe.id"
        :recipe="recipe"
        :show-actions="true"
        :manage="true"
        @edit="openEdit"
        @delete="confirmDelete"
      />
    </div>

    <EmptyState
      v-else
      emoji="📝"
      title="还没有食谱"
      description="点击右上角「新建食谱」开始添加吧～"
    />

    <RecipeForm
      :show="showForm"
      :recipe="editingRecipe"
      @close="showForm = false"
      @save="handleSave"
    />

    <ConfirmDialog
      :show="showConfirm"
      title="确认删除"
      :message="`确定要删除「${deleteTarget?.name}」吗？删除后无法恢复哦～`"
      :danger="true"
      confirm-text="删除"
      @confirm="doDelete"
      @cancel="showConfirm = false"
    />
  </div>
</template>

<style scoped>
.manage-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-lg);
  margin-bottom: var(--space-2xl);
  flex-wrap: wrap;
}

.manage-title {
  font-family: var(--font-handwritten);
  font-size: var(--text-2xl);
  font-weight: 400;
  color: var(--color-deep-brown);
  margin-bottom: var(--space-xs);
}

.manage-subtitle {
  font-size: var(--text-sm);
  color: var(--color-brown-muted);
}

.manage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-xl);
}

@media (max-width: 640px) {
  .manage-header { flex-direction: column; }
  .manage-add-btn { width: 100%; text-align: center; }
  .manage-grid { grid-template-columns: 1fr; }
}
</style>
