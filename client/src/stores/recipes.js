import { defineStore } from 'pinia'
import api from '@/composables/useApi'

export const useRecipeStore = defineStore('recipes', {
  state: () => ({
    recipes: [],
    currentRecipe: null,
    loading: false,
    error: null
  }),

  actions: {
    async fetchAll(tag = null) {
      this.loading = true
      this.error = null
      try {
        const params = tag ? { tag } : {}
        const data = await api.get('/recipes', { params })
        this.recipes = data.recipes
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async fetchOne(id) {
      this.loading = true
      this.error = null
      try {
        const data = await api.get(`/recipes/${id}`)
        this.currentRecipe = data.recipe
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async create(formData) {
      this.loading = true
      this.error = null
      try {
        const data = await api.post('/recipes', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        await this.fetchAll()
        return data
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async update(id, formData) {
      this.loading = true
      this.error = null
      try {
        await api.put(`/recipes/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        await this.fetchAll()
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async delete(id) {
      try {
        await api.delete(`/recipes/${id}`)
        this.recipes = this.recipes.filter(r => r.id !== id)
      } catch (err) {
        this.error = err.message
        throw err
      }
    }
  }
})
