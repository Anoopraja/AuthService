const baseURL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(method, url, options = {}) {
  const target = new URL(url, window.location.origin);
  if (options.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') target.searchParams.set(key, value);
    });
  }

  const headers = new Headers(options.headers);
  let body;
  if (options.data !== undefined) {
    headers.set('Content-Type', 'application/json');
    body = JSON.stringify(options.data);
  }

  const response = await fetch(`${baseURL}${target.pathname}${target.search}`, {
    method: method.toUpper(),
    credentials: 'include',
    headers,
    body,
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.response = { status: response.status, data };
    throw error;
  }

  return { data };
}

const api = (config) => request(config.method, config.url, { data: config.data, params: config.params });
api.get = (url, options) => request('get', url, options);
api.post = (url, data, options) => request('post', url, { ...options, data });
api.patch = (url, data, options) => request('patch', url, { ...options, data });
api.delete = (url, options) => request('delete', url, options);

export default api;
