import { defineStore } from 'pinia'
import api from '@/composables/useApi'

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchAll(status = null) {
      this.loading = true
      this.error = null
      try {
        const params = status ? { status } : {}
        const data = await api.get('/orders', { params })
        this.orders = data.orders
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async create(orderData) {
      try {
        const data = await api.post('/orders', orderData)
        return data
      } catch (err) {
        this.error = err.message
        throw err
      }
    },

    async updateStatus(id, status) {
      try {
        await api.patch(`/orders/${id}`, { status })
        await this.fetchAll()
      } catch (err) {
        this.error = err.message
        throw err
      }
    },

    async cancel(id) {
      try {
        await api.delete(`/orders/${id}`)
        this.orders = this.orders.filter(o => o.id !== id)
      } catch (err) {
        this.error = err.message
        throw err
      }
    }
  }
})
