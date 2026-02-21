import { createContext, useState, useContext, useEffect } from 'react';

// Create the context
const AuthContext = createContext();

// Custom hook to use the AuthContext easily in any component
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for an existing session on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('student_session');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials) => {
    setIsLoading(true);
    
    try {
      // TODO: Replace this simulated delay with your Express backend API call
      // const response = await axios.post('/api/auth/login', credentials);
      
      return new Promise((resolve) => {
        setTimeout(() => {
          // Simulated successful response
          const mockUserData = {
            id: 'STU12345',
            name: 'Kartik Student',
            role: 'student',
            token: 'mock-jwt-token-123'
          };
          
          setUser(mockUserData);
          localStorage.setItem('student_session', JSON.stringify(mockUserData));
          setIsLoading(false);
          resolve({ success: true });
        }, 1000);
      });
    } catch (error) {
      setIsLoading(false);
      console.error("Login failed:", error);
      return { success: false, message: "Invalid credentials" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('student_session');
    // Optional: redirect to home or login page here using useNavigate
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;