// AuthContext.tsx
import {clearLoginMmkvData} from '@utils/storageUtil';
import React, {createContext, useState, useContext} from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);
type CC = {
  children: any;
};
export const AuthProvider: React.FC<CC> = ({children}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const login = () => {
    // Perform authentication logic (e.g., check credentials)
    // If authentication is successful, set isAuthenticated to true
    setIsAuthenticated(true);
  };

  const logout = () => {
    // Perform logout logic
    clearLoginMmkvData();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{isAuthenticated, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};
