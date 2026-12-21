import { api } from './client.js'
import { list } from './contracts.js'
const path = (id) => '/user/projects/' + encodeURIComponent(id)

export const userApi = {
  all: async (id) => list((await api.get(path(id))).data, 'users'),
  create: (id, body) => api.post(path(id), body),
}
