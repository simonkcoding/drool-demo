import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api/rules'

export const api = {
  // Health check
  health: async () => {
    const response = await axios.get(`${API_BASE_URL}/health`)
    return response.data
  },

  // Create order and trigger Drools rules
  createOrder: async (orderData) => {
    const response = await axios.post(`${API_BASE_URL}/order`, orderData, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response
  },

  // Process existing order (alternative endpoint)
  processOrder: async (orderData) => {
    const response = await axios.post(`${API_BASE_URL}/process`, orderData, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response
  }
}

export default api
