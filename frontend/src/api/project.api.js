import { api } from './client.js'
import { entity, list } from './contracts.js'
const id = encodeURIComponent

export const projectApi = {
  all: async () => list((await api.get('/project/all')).data, 'projects'),
  get: async (projectId) => entity((await api.get('/project/' + id(projectId))).data, 'project'),
  create: (body) => api.post('/project/create', body),
  update: (projectId, body) => api.put('/project/update/' + id(projectId), body),
  remove: (projectId) => api.delete('/project/delete/' + id(projectId)),
}
