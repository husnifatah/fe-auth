import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';
import { apiClient, ApiResponse, AuthTokens } from '../utils/api';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
}

interface ForgotPasswordData {
  email: string;
}

interface ResetPasswordData {
  token: string;
  password: string;
}

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  refreshToken: () => Promise<boolean>;
  forgotPassword: (data: ForgotPasswordData) => Promise<{ success: boolean; message?: string }>;
  resetPassword: (data: ResetPasswordData) => Promise<{ success: boolean; message?: string }>;
  fetchProfile: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  const setLoading = (loading: boolean) => {
    setState(prev => ({ ...prev, isLoading: loading }));
  };

  const setUser = (user: User | null) => {
    setState(prev => ({
      ...prev,
      user,
      isAuthenticated: !!user,
      isLoading: false,
    }));
  };

  // Initialize auth state on app load
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      const userData = localStorage.getItem('user');

      if (accessToken && userData) {
        try {
          const user = JSON.parse(userData);
          setUser(user);
          
          // Verify token is still valid by fetching fresh profile data
          await fetchProfile();
        } catch (error) {
          console.error('Failed to parse user data:', error);
          clearAuthData();
        }
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
      clearAuthData();
    }
  };

  const clearAuthData = () => {
    apiClient.clearTokens();
    setUser(null);
    setError(null);
  };

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; message?: string }> => {
    setLoading(true);
    setError(null);

    try {
      // For demo purposes, simulate API call with demo users
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const demoUsers: (User & { password: string })[] = [
        {
          id: '1',
          username: 'Admin',
          email: 'admin@edookstore.com',
          role: 'admin',
          createdAt: new Date().toISOString(),
          password: '12345678',
        },
        {
          id: '2',
          username: 'John Doe',
          email: 'user@example.com',
          role: 'user',
          createdAt: new Date().toISOString(),
          password: '12345678',
        },
      ];

      const user = demoUsers.find(u => u.email === credentials.email);
      
      if (user && user.password === credentials.password) {
        // Simulate token response
        const tokens: AuthTokens = {
          accessToken: `demo_access_token_${user.id}_${Date.now()}`,
          refreshToken: `demo_refresh_token_${user.id}_${Date.now()}`,
        };

        apiClient.setTokens(tokens);
        
        const { password, ...userWithoutPassword } = user;
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        setUser(userWithoutPassword);

        return { success: true };
      }

      setError('Email atau password tidak valid');
      setLoading(false);
      return { success: false, message: 'Email atau password tidak valid' };

      // Real API implementation would be:
      // const response = await apiClient.post<{ user: User; tokens: AuthTokens }>('/auth/login', credentials);
      //
      // if (response.success && response.data) {
      //   apiClient.setTokens(response.data.tokens);
      //   localStorage.setItem('user', JSON.stringify(response.data.user));
      //   setUser(response.data.user);
      //   return { success: true };
      // }
      //
      // const message = response.message || 'Login failed';
      // setError(message);
      // setLoading(false);
      // return { success: false, message };

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed';
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; message?: string }> => {
    setLoading(true);
    setError(null);

    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if email already exists (demo validation)
      const existingEmails = ['admin@edookstore.com', 'user@example.com'];
      if (existingEmails.includes(data.email)) {
        setError('Email sudah terdaftar');
        setLoading(false);
        return { success: false, message: 'Email sudah terdaftar' };
      }

      const newUser: User = {
        id: Date.now().toString(),
        username: data.username,
        email: data.email,
        role: 'user',
        createdAt: new Date().toISOString(),
      };

      // Simulate token response
      const tokens: AuthTokens = {
        accessToken: `demo_access_token_${newUser.id}_${Date.now()}`,
        refreshToken: `demo_refresh_token_${newUser.id}_${Date.now()}`,
      };

      apiClient.setTokens(tokens);
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);

      return { success: true };

      // Real API implementation would be:
      // const response = await apiClient.post<{ user: User; tokens: AuthTokens }>('/auth/register', data);
      //
      // if (response.success && response.data) {
      //   apiClient.setTokens(response.data.tokens);
      //   localStorage.setItem('user', JSON.stringify(response.data.user));
      //   setUser(response.data.user);
      //   return { success: true };
      // }
      //
      // const message = response.message || 'Registration failed';
      // setError(message);
      // setLoading(false);
      // return { success: false, message };

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed';
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const forgotPassword = async (data: ForgotPasswordData): Promise<{ success: boolean; message?: string }> => {
    setLoading(true);
    setError(null);

    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo validation - check if email exists
      const existingEmails = ['admin@edookstore.com', 'user@example.com'];
      if (!existingEmails.includes(data.email)) {
        setError('Email tidak ditemukan');
        setLoading(false);
        return { success: false, message: 'Email tidak ditemukan' };
      }

      setLoading(false);
      return { success: true, message: 'Link reset password telah dikirim ke email Anda' };

      // Real API implementation would be:
      // const response = await apiClient.post('/auth/forgot-password', data);
      // setLoading(false);
      //
      // if (response.success) {
      //   return { success: true, message: response.message || 'Reset link sent to your email' };
      // }
      //
      // const message = response.message || 'Failed to send reset email';
      // setError(message);
      // return { success: false, message };

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send reset email';
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const resetPassword = async (data: ResetPasswordData): Promise<{ success: boolean; message?: string }> => {
    setLoading(true);
    setError(null);

    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo validation - simple token check
      if (!data.token.startsWith('demo_reset_token_')) {
        setError('Token reset tidak valid atau sudah kedaluwarsa');
        setLoading(false);
        return { success: false, message: 'Token reset tidak valid atau sudah kedaluwarsa' };
      }

      setLoading(false);
      return { success: true, message: 'Password berhasil direset. Silakan login dengan password baru.' };

      // Real API implementation would be:
      // const response = await apiClient.post('/auth/reset-password', data);
      // setLoading(false);
      //
      // if (response.success) {
      //   return { success: true, message: response.message || 'Password reset successful' };
      // }
      //
      // const message = response.message || 'Failed to reset password';
      // setError(message);
      // return { success: false, message };

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to reset password';
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const fetchProfile = async (): Promise<void> => {
    try {
      // For demo purposes, just validate current user data
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        setUser(user);
      }

      // Real API implementation would be:
      // const response = await apiClient.get<User>('/auth/profile');
      //
      // if (response.success && response.data) {
      //   localStorage.setItem('user', JSON.stringify(response.data));
      //   setUser(response.data);
      // } else {
      //   throw new Error('Failed to fetch profile');
      // }

    } catch (error) {
      console.error('Failed to fetch profile:', error);
      clearAuthData();
      throw error;
    }
  };

  const refreshToken = async (): Promise<boolean> => {
    try {
      // For demo purposes, simulate refresh
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        return false;
      }

      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simulate new tokens
      const user = state.user;
      if (user) {
        const tokens: AuthTokens = {
          accessToken: `demo_access_token_${user.id}_${Date.now()}`,
          refreshToken: `demo_refresh_token_${user.id}_${Date.now()}`,
        };
        apiClient.setTokens(tokens);
        return true;
      }

      return false;

      // Real API implementation would be handled by apiClient automatically
      // This method is mainly for manual refresh if needed

    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  };

  const logout = () => {
    clearAuthData();
    
    // Real API implementation might include:
    // apiClient.post('/auth/logout').catch(console.error);
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        refreshToken,
        forgotPassword,
        resetPassword,
        fetchProfile,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};