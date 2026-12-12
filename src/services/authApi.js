import api from './api'

export const authApi = {
  async register(payload) {
    const { data } = await api.post('/api/register', payload)
    return data
  },
  async login(payload) {
    const { data } = await api.post('/api/login', payload)
    if (typeof data?.token !== 'string' || !data.token) {
      throw new Error('The server response did not include a valid sign-in token.')
    }
    return data
  },
}
