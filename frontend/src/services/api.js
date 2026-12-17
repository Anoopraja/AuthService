import axios from 'axios';
export const isMock = import.meta.env.VITE_API_MODE !== 'live';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, withCredentials: true });
if (isMock) api.defaults.adapter = async (c) => (await import('../mocks/db')).adapter(c);
export default api;
