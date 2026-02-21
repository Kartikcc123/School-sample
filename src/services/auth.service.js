import { API_BASE_URL } from '../utils/constants';

export const authService = {
  login: async (credentials) => {
    try {
      // Future Express integration:
      // const response = await fetch(`${API_BASE_URL}/auth/login`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(credentials)
      // });
      // if (!response.ok) throw new Error('Login failed');
      // return await response.json();

      // Simulated API response for frontend-only phase:
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (credentials.studentId && credentials.password) {
            resolve({
              success: true,
              token: 'mock-jwt-token-789',
              user: { id: credentials.studentId, name: 'Demo Student', role: 'student' }
            });
          } else {
            reject(new Error('Invalid credentials provided'));
          }
        }, 1200);
      });
    } catch (error) {
      console.error("Auth Service Error:", error);
      throw error;
    }
  }
};