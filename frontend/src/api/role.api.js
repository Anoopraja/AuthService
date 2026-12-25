import { api } from './client.js'
import { list } from './contracts.js'
const path = (id) => '/role/projects/' + encodeURIComponent(id)

export const roleApi = {
  all: async (id) => list((await api.get(path(id))).data, 'roles'),
  create: (id, body) => api.post(path(id), body),
  replacePermissions: (projectId, roleId, permissions) =>
    api.put(path(projectId) + '/' + encodeURIComponent(roleId) + '/permissions', { permissions }),
  remove: (projectId, roleId) => api.delete(path(projectId) + '/' + encodeURIComponent(roleId)),
}
