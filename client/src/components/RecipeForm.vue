<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: { type: Boolean, required: true },
  recipe: { type: Object, default: null }
})

const emit = defineEmits(['close', 'save'])

const isEdit = ref(false)
const name = ref('')
const description = ref('')
const notes = ref('')
const coverImage = ref(null)
const coverPreview = ref('')
const ingredients = ref([{ name: '', amount: '' }])
const steps = ref([{ text: '' }])
const tagInput = ref('')
const tags = ref([])
const submitting = ref(false)

const commonTags = ['家常菜', '快手菜', '下饭菜', '硬菜', '宴客', '汤品', '素菜', '肉食', '早餐', '养生', '新手友好', '面食']

watch(() => props.show, (val) => {
  if (!val) return
  if (props.recipe) {
    isEdit.value = true
    name.value = props.recipe.name
    description.value = props.recipe.description
    notes.value = props.recipe.notes
    ingredients.value = props.recipe.ingredients?.length ? [...props.recipe.ingredients] : [{ name: '', amount: '' }]
    steps.value = props.recipe.steps?.length ? props.recipe.steps.map(s => ({ text: s.text })) : [{ text: '' }]
    tags.value = [...(props.recipe.tags || [])]
    coverImage.value = null
    coverPreview.value = props.recipe.cover_image ? `/uploads/${props.recipe.cover_image}` : ''
  } else {
    isEdit.value = false
    name.value = ''
    description.value = ''
    notes.value = ''
    ingredients.value = [{ name: '', amount: '' }]
    steps.value = [{ text: '' }]
    tags.value = []
    coverImage.value = null
    coverPreview.value = ''
    tagInput.value = ''
  }
  submitting.value = false
})

function onCoverChange(e) {
  const file = e.target.files[0]
  if (!file) return
  coverImage.value = file
  coverPreview.value = URL.createObjectURL(file)
}

function addIngredient() {
  ingredients.value.push({ name: '', amount: '' })
}

function removeIngredient(index) {
  if (ingredients.value.length > 1) ingredients.value.splice(index, 1)
}

function addStep() {
  steps.value.push({ text: '' })
}

function removeStep(index) {
  if (steps.value.length > 1) steps.value.splice(index, 1)
}

function moveStep(index, dir) {
  const newIndex = index + dir
  if (newIndex < 0 || newIndex >= steps.value.length) return
  const temp = steps.value[index]
  steps.value[index] = steps.value[newIndex]
  steps.value[newIndex] = temp
}

function toggleTag(tag) {
  const idx = tags.value.indexOf(tag)
  if (idx > -1) tags.value.splice(idx, 1)
  else if (tags.value.length < 5) tags.value.push(tag)
}

function addCustomTag() {
  const tag = tagInput.value.trim()
  if (tag && !tags.value.includes(tag) && tags.value.length < 5) {
    tags.value.push(tag)
    tagInput.value = ''
  }
}

async function handleSubmit() {
  const validIngredients = ingredients.value.filter(i => i.name.trim())
  const validSteps = steps.value.filter(s => s.text.trim())
  if (!name.value.trim()) return
  if (!validIngredients.length) return
  if (!validSteps.length) return

  submitting.value = true
  const formData = new FormData()
  formData.append('name', name.value.trim())
  formData.append('description', description.value.trim())
  formData.append('notes', notes.value.trim())
  formData.append('ingredients', JSON.stringify(validIngredients))
  formData.append('steps', JSON.stringify(validSteps.map((s, i) => ({ order: i + 1, text: s.text }))))
  formData.append('tags', JSON.stringify(tags.value))
  if (coverImage.value) formData.append('cover_image', coverImage.value)

  emit('save', { formData, isEdit: isEdit.value, id: props.recipe?.id })
}
</script>

<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="show" class="form-overlay" @click.self="$emit('close')">
        <div class="recipe-form modal-content">
          <div class="recipe-form__header">
            <h2>{{ isEdit ? '编辑食谱' : '新建食谱' }}</h2>
            <button class="recipe-form__close" @click="$emit('close')">&times;</button>
          </div>

          <div class="recipe-form__body">
            <!-- 菜名 -->
            <label class="form-field">
              <span>菜名 *</span>
              <input v-model="name" type="text" placeholder="如：番茄炒蛋" maxlength="50" />
            </label>

            <!-- 描述 -->
            <label class="form-field">
              <span>一句话描述</span>
              <input v-model="description" type="text" placeholder="这道菜的故事..." maxlength="100" />
            </label>

            <!-- 封面图 -->
            <label class="form-field">
              <span>封面图</span>
              <div class="form-cover">
                <input type="file" accept="image/*" @change="onCoverChange" class="form-cover__input" />
                <div v-if="coverPreview" class="form-cover__preview">
                  <img :src="coverPreview" alt="预览" />
                </div>
                <div v-else class="form-cover__placeholder">点击上传封面图</div>
              </div>
            </label>

            <!-- 食材 -->
            <div class="form-field">
              <span>食材清单 *</span>
              <div class="form-ingredients">
                <div v-for="(item, i) in ingredients" :key="i" class="form-ingredient-row">
                  <input v-model="item.name" placeholder="食材名" class="form-ingredient-row__name" />
                  <input v-model="item.amount" placeholder="用量（如：2个）" class="form-ingredient-row__amount" />
                  <button v-if="ingredients.length > 1" class="btn-ghost btn-sm form-ingredient-row__remove" @click="removeIngredient(i)">✕</button>
                </div>
                <button class="btn-ghost btn-sm form-add-btn" @click="addIngredient">+ 添加食材</button>
              </div>
            </div>

            <!-- 步骤 -->
            <div class="form-field">
              <span>烹饪步骤 *</span>
              <div class="form-steps">
                <div v-for="(step, i) in steps" :key="i" class="form-step-row">
                  <span class="form-step-row__num">{{ i + 1 }}</span>
                  <textarea v-model="step.text" :placeholder="`步骤 ${i + 1}...`" rows="2" class="form-step-row__text" />
                  <div class="form-step-row__controls">
                    <button class="btn-ghost btn-sm" @click="moveStep(i, -1)" :disabled="i === 0">↑</button>
                    <button class="btn-ghost btn-sm" @click="moveStep(i, 1)" :disabled="i === steps.length - 1">↓</button>
                    <button v-if="steps.length > 1" class="btn-danger btn-sm" @click="removeStep(i)">✕</button>
                  </div>
                </div>
                <button class="btn-ghost btn-sm form-add-btn" @click="addStep">+ 添加步骤</button>
              </div>
            </div>

            <!-- 小贴士 -->
            <label class="form-field">
              <span>烹饪小贴士</span>
              <textarea v-model="notes" placeholder="一些温馨的小提示..." rows="3" />
            </label>

            <!-- 标签 -->
            <div class="form-field">
              <span>标签</span>
              <div class="form-tags">
                <button
                  v-for="tag in commonTags"
                  :key="tag"
                  class="form-tag"
                  :class="{ 'form-tag--active': tags.includes(tag) }"
                  @click="toggleTag(tag)"
                >{{ tag }}</button>
              </div>
              <div class="form-tag-input">
                <input v-model="tagInput" placeholder="自定义标签..." maxlength="8" @keyup.enter="addCustomTag" />
                <button class="btn-ghost btn-sm" @click="addCustomTag">添加</button>
              </div>
              <div v-if="tags.length" class="form-tags-selected">
                <span v-for="tag in tags" :key="tag" class="form-tag form-tag--active" @click="toggleTag(tag)">{{ tag }} ×</span>
              </div>
            </div>
          </div>

          <div class="recipe-form__footer">
            <button class="btn-ghost" @click="$emit('close')">取消</button>
            <button class="btn-primary" @click="handleSubmit" :disabled="submitting">
              {{ submitting ? '保存中...' : (isEdit ? '更新食谱' : '保存食谱') }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.form-overlay {
  position: fixed;
  inset: 0;
  background: rgba(74, 55, 40, 0.25);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  z-index: 1000;
  padding: var(--space-md);
  overflow-y: auto;
}

.recipe-form {
  background: var(--color-paper);
  border-radius: var(--radius-xl);
  width: 100%;
  max-width: 640px;
  margin: var(--space-lg) 0;
  box-shadow: var(--shadow-modal);
  border: 1px solid var(--color-paper-dark);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
}

.recipe-form__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) var(--space-xl);
  border-bottom: 1px solid var(--color-paper-dark);
  flex-shrink: 0;
}

.recipe-form__header h2 {
  font-family: var(--font-handwritten);
  font-size: var(--text-xl);
  font-weight: 400;
  color: var(--color-deep-brown);
}

.recipe-form__close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-paper-dark);
  background: transparent;
  font-size: 1.2rem;
  color: var(--color-brown-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
}

.recipe-form__close:hover {
  background: var(--color-paper-dark);
}

.recipe-form__body {
  padding: var(--space-xl);
  overflow-y: auto;
  flex: 1;
}

.recipe-form__footer {
  padding: var(--space-lg) var(--space-xl);
  border-top: 1px solid var(--color-paper-dark);
  display: flex;
  justify-content: flex-end;
  gap: var(--space-md);
  flex-shrink: 0;
}

/* Fields */
.form-field {
  display: block;
  margin-bottom: var(--space-xl);
}

.form-field > span {
  display: block;
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-brown-light);
  margin-bottom: var(--space-xs);
}

.form-field > input,
.form-field > textarea {
  width: 100%;
}

/* Cover */
.form-cover__input {
  font-size: var(--text-sm);
}

.form-cover__preview {
  margin-top: var(--space-sm);
  border-radius: var(--radius-md);
  overflow: hidden;
  max-width: 200px;
}

.form-cover__preview img {
  width: 100%;
  object-fit: cover;
}

.form-cover__placeholder {
  margin-top: var(--space-sm);
  padding: var(--space-lg);
  border: 2px dashed var(--color-divider);
  border-radius: var(--radius-md);
  text-align: center;
  color: var(--color-brown-muted);
  font-size: var(--text-sm);
  cursor: pointer;
}

/* Ingredients */
.form-ingredient-row {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
  align-items: center;
}

.form-ingredient-row__name { flex: 2; }
.form-ingredient-row__amount { flex: 1; }

.form-ingredient-row__remove {
  flex-shrink: 0;
}

/* Steps */
.form-step-row {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
  align-items: flex-start;
}

.form-step-row__num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid var(--color-terracotta);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-terracotta);
  flex-shrink: 0;
  margin-top: 2px;
}

.form-step-row__text {
  flex: 1;
}

.form-step-row__controls {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
  flex-direction: column;
}

.form-step-row__controls .btn-sm {
  padding: 2px 8px;
  font-size: var(--text-xs);
}

.form-add-btn {
  margin-top: var(--space-sm);
}

/* Tags */
.form-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-bottom: var(--space-sm);
}

.form-tag {
  display: inline-block;
  padding: 2px 12px;
  font-size: var(--text-xs);
  font-family: var(--font-sans);
  color: var(--color-brown-muted);
  background: var(--color-cream);
  border: 1px solid var(--color-divider);
  border-radius: 20px;
  cursor: pointer;
  transition: all var(--transition-fast);
  font-weight: 400;
}

.form-tag--active {
  background: var(--color-terracotta);
  color: #fff;
  border-color: var(--color-terracotta);
}

.form-tag:hover:not(.form-tag--active) {
  background: var(--color-paper-dark);
}

.form-tag-input {
  display: flex;
  gap: var(--space-sm);
}

.form-tag-input input {
  flex: 1;
}

.form-tags-selected {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: var(--space-sm);
}
</style>
