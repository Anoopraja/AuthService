import { api } from './client.js'
import { entity } from './contracts.js'

export const developerApi = {
  register: (body) => api.post('/developer/register', body),
  login: (body) => api.post('/developer/login', body),
  logout: () => api.post('/developer/logout'),
  me: async () => entity((await api.get('/developer/me')).data, 'developer'),
  remove: () => api.delete('/developer/delete'),
}
