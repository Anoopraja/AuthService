import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true,
  timeout: 10000,
});

http.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const status = err.response?.status;
    if (status === 401 && !err.config.url.endsWith("/login"))
      window.dispatchEvent(new Event("auth:expired"));
    const message = status >= 500 ? "Server error. Try again." : err.response?.data?.message || "Cannot reach the server.";
    return Promise.reject(Object.assign(new Error(message), { status }));
  },
);

export const api = {
  me: () => http.get("/developer/me"),
  login: (body) => http.post("/developer/login", body),
  register: (body) => http.post("/developer/register", body),
  logout: () => http.post("/developer/logout"),
  deleteAccount: () => http.delete("/developer/delete"),
  projects: () =>
    http.get("/project/all").catch((e) => {
      if (e.status === 404) return { data: [] };
      throw e;
    }),
  createProject: (body) => http.post("/project/create", body),
  updateProject: (id, body) => http.put(`/project/update/${id}`, body),
  deleteProject: (id) => http.delete(`/project/delete/${id}`),
  roles: (id) => http.get(`/role/projects/${id}`),
  createRole: (id, body) => http.post(`/role/projects/${id}`, body),
  users: (id) => http.get(`/user/projects/${id}`),
  createUser: (id, body) => http.post(`/user/projects/${id}`, body),
};
