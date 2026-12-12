import api from './api'

function isProduct(value) {
  return value && typeof value === 'object'
    && typeof value._id === 'string'
    && typeof value.title === 'string'
    && Number.isFinite(Number(value.price))
    && typeof value.image === 'string'
}

function requireProduct(value) {
  if (!isProduct(value)) throw new Error('The server returned an invalid product.')
  return value
}

export const productsApi = {
  async list(maxlimit = 20) {
    const { data } = await api.get('/products', { params: { maxlimit } })
    if (!Array.isArray(data)) throw new Error('The server returned an invalid product list.')
    return data.map(requireProduct)
  },
  async get(id) {
    const { data } = await api.get('/product', { params: { pid: id } })
    return requireProduct(data)
  },
  async create(payload) {
    const { data } = await api.post('/products', payload)
    return requireProduct(data?.product)
  },
  async update(id, payload) {
    const { data } = await api.patch(`/product/${id}`, payload)
    return requireProduct(data?.product)
  },
  async remove(id) {
    const { data } = await api.delete(`/product/${id}`)
    return data
  },
}
