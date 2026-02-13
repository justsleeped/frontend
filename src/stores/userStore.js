import { defineStore } from 'pinia';
import { logout as logoutApi } from '@/api/auth.js';

export const useUserStore = defineStore('user', {
  state: () => {
    const roleStr = localStorage.getItem('role');
    let role = [];
    try {
      if (roleStr) {
        role = JSON.parse(roleStr);
      }
    } catch (e) {
      console.warn('Failed to parse role from localStorage:', e);
      localStorage.removeItem('role');
    }
    
    return {
      userInfo: null,
      token: localStorage.getItem('token') || null,
      realName: localStorage.getItem('realName') || null,
      role: role,
      isAuthenticated: false,
    };
  },

  getters: {
    isLoggedIn: (state) => !!state.token,
    getUserInfo: (state) => state.userInfo,
    getToken: (state) => state.token,
    getRealName: (state) => state.realName,
    getRole: (state) => state.role,
    isStudent: (state) => {
      const roles = state.role || [];
      return Array.isArray(roles) && roles.includes('STUDENT');
    },
    isAdmin: (state) => {
      const roles = state.role || [];
      return Array.isArray(roles) && roles.includes('ADMIN');
    },
  },

  actions: {
    setToken(token) {
      this.token = token;
      this.isAuthenticated = true;
      localStorage.setItem('token', token);
    },

    clearToken() {
      this.token = null;
      this.userInfo = null;
      this.realName = null;
      this.role = [];
      this.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('realName');
      localStorage.removeItem('role');
    },

    setUserInfo(userInfo) {
      this.userInfo = userInfo;
    },

    setRealName(realName) {
      this.realName = realName;
      localStorage.setItem('realName', realName);
    },

    setRole(role) {
      this.role = role;
      localStorage.setItem('role', JSON.stringify(role));
    },

    logout() {
      return logoutApi().then(() => {
        this.clearToken();
      }).catch((error) => {
        console.error('Logout API error:', error);
        this.clearToken();
      });
    }
  }
});