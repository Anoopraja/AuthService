import axios from 'axios'

export const apiBaseURL = import.meta.env.VITE_API_URL || (
  import.meta.env.DEV
    ? 'http://localhost:3000'
    : 'https://authservice-zx0x.onrender.com'
)

export const api = axios.create({
  baseURL: apiBaseURL,
  withCredentials: true,
  timeout: 15000,
  headers: { Accept: 'application/json' },
})
api.interceptors.response.use(response => {
  if (response.data?.success === false) throw new Error(response.data.message || 'The server rejected the request.')
  return response
})
export function errorMessage(error) {
  if (error?.response) return error.response.data?.message || 'Request failed (' + error.response.status + ').'
  if (error?.code === 'ECONNABORTED') return 'The server took too long to respond. Please retry.'
  if (error?.code === 'ERR_NETWORK') return 'Cannot reach the API. Check the backend URL, server and CORS configuration.'
  return error?.message || 'Something went wrong. Please retry.'
}