import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      // Set auth header for all future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });
      const { token, ...userData } = res.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setUser(userData);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      return true;
    } catch (error) {
      console.error('Login error:', error.response?.data?.message || error.message);
      throw error.response?.data?.message || 'Login failed';
    }
  };

  const register = async (name, email, password, course) => {
    try {
      await axios.post('http://localhost:5000/api/register', { name, email, password, course });
      return true;
    } catch (error) {
      console.error('Register error:', error.response?.data?.message || error.message);
      throw error.response?.data?.message || 'Registration failed';
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  const updateProfile = async (type, data) => {
    try {
      if (type === 'course') {
        const res = await axios.put('http://localhost:5000/api/update-course', data);
        const updatedUser = { ...user, course: res.data.course };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return 'Course updated successfully';
      } else if (type === 'password') {
        const res = await axios.put('http://localhost:5000/api/update-password', data);
        return res.data.message;
      }
    } catch (error) {
      throw error.response?.data?.message || 'Update failed';
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
