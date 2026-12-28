import { api } from "./client.js";

const tenantPath = (projectId) => `/tenant/${encodeURIComponent(projectId)}`;

export const tenantApi = {
  register: (projectId, body) => api.post(`${tenantPath(projectId)}/register`, body),
  login: (projectId, body) => api.post(`${tenantPath(projectId)}/login`, body),
  adminLogin: (projectId, body) => api.post(`${tenantPath(projectId)}/admin/login`, body),
  me: (projectId, accessToken) => api.get(`${tenantPath(projectId)}/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  }),
  adminMe: (projectId, accessToken) => api.get(`${tenantPath(projectId)}/admin/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  }),
};