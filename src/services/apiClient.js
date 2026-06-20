const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiClient = {
  async get(endpoint) {
    // In a real scenario, this would be:
    // const response = await fetch(`${BASE_URL}${endpoint}`);
    // return await response.json();
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ mock: true, endpoint });
      }, 500);
    });
  },
  
  async post(endpoint, data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ mock: true, endpoint, success: true });
      }, 500);
    });
  }
};
