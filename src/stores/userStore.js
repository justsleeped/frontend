import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: false,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    getUserInfo: (state) => state.userInfo,
    getToken: (state) => state.token,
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
      this.isAuthenticated = false;
      localStorage.removeItem('token');
    },

    setUserInfo(userInfo) {
      this.userInfo = userInfo;
    },

    logout() {
      this.clearToken();
    }
  }
});