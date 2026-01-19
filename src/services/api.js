// src/services/api.js
const API_URL = 'http://localhost:8000/api';

export const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();
      }

      return { 
        ok: data.success || response.ok, 
        data: data.data || data, 
        message: data.message,
        status: response.status 
      };
    } catch (error) {
      console.error('API Error:', error);
      return { ok: false, data: null, message: 'Error de conexión', status: 500 };
    }
  },

  // Auth
  login: (credentials) => api.request('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  register: (userData) => api.request('/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  logout: () => api.request('/logout', { method: 'POST' }),

  // Cocktails
  getCocktails: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.request(`/cocktails${query ? `?${query}` : ''}`);
  },
  
  searchCocktails: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.request(`/cocktails/search${query ? `?${query}` : ''}`);
  },
  
  getCocktail: (id) => api.request(`/cocktails/${id}`),
  
  createCocktail: (data) => api.request('/cocktails', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  updateCocktail: (id, data) => api.request(`/cocktails/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  deleteCocktail: (id) => api.request(`/cocktails/${id}`, {
    method: 'DELETE',
  }),
  
  addFavorite: (id) => api.request(`/cocktails/${id}/favorite`, {
    method: 'POST',
  }),

  removeFavorite: (id) => api.request(`/cocktails/${id}/favorite`, {
    method: 'DELETE',
  }),

  // Ingredients
  getIngredients: () => api.request('/ingredients'),
  
  createIngredient: (data) => api.request('/ingredients', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  updateIngredient: (id, data) => api.request(`/ingredients/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  deleteIngredient: (id) => api.request(`/ingredients/${id}`, {
    method: 'DELETE',
  }),

  // User Profile - ACTUALIZACIÓN PARCIAL
  partialUpdateUser: (id, data) => api.request(`/users/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  // User Profile - ACTUALIZACIÓN COMPLETA
  updateProfile: (id, data) => api.request(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  deleteAccount: (id) => api.request(`/users/${id}`, {
    method: 'DELETE',
  }),
};