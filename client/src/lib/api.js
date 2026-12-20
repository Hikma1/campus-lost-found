const BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiError extends Error {
  constructor(message, status, errors = []) {
    super(message);
    this.status = status;
    this.errors = errors;
    this.name = 'ApiError';
  }
}

async function request(method, endpoint, data = null, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const config = {
    method,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  };

  if (data) config.body = JSON.stringify(data);

  const res = await fetch(url, config);

  // Handle 401 token expiry — try refresh once
  if (res.status === 401 && !options._retry) {
    try {
      await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      });
      return request(method, endpoint, data, { ...options, _retry: true });
    } catch {
      // refresh failed, let the 401 propagate
    }
  }

  let json;
  try {
    json = await res.json();
  } catch {
    json = { message: 'An unexpected error occurred.' };
  }

  if (!res.ok) {
    throw new ApiError(json.message || 'Request failed', res.status, json.errors || []);
  }

  return json;
}

const api = {
  get:    (endpoint, options) => request('GET', endpoint, null, options),
  post:   (endpoint, data, options) => request('POST', endpoint, data, options),
  patch:  (endpoint, data, options) => request('PATCH', endpoint, data, options),
  delete: (endpoint, options) => request('DELETE', endpoint, null, options),
};

// Keep axios-like shape: api.get(...) returns { data: ... }
// We'll wrap so callers can do const { data } = await api.get(...)
const wrapped = {
  get:    async (...args) => ({ data: await api.get(...args) }),
  post:   async (...args) => ({ data: await api.post(...args) }),
  patch:  async (...args) => ({ data: await api.patch(...args) }),
  delete: async (...args) => ({ data: await api.delete(...args) }),
};

export { ApiError };
export default wrapped;
