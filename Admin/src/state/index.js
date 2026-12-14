import { createSlice } from "@reduxjs/toolkit";

// Get initial state from localStorage
const getInitialAuthState = () => {
  try {
    const authData = localStorage.getItem('authData');
    if (authData) {
      const parsed = JSON.parse(authData);
      return {
        isAuthenticated: true,
        user: parsed.user,
        token: parsed.token
      };
    }
  } catch (error) {
    console.error('Error parsing auth data from localStorage:', error);
  }
  return {
    isAuthenticated: false,
    user: null,
    token: null
  };
};

const initialState = {
  mode: "light",
  userId: "63701cc1f03239b7f700000e",
  ...getInitialAuthState(),
};

export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setMode: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    login: (state, action) => {
      const { user, token } = action.payload;
      state.isAuthenticated = true;
      state.user = user;
      state.token = token;

      // Store in localStorage
      try {
        localStorage.setItem('authData', JSON.stringify({ user, token }));
      } catch (error) {
        console.error('Error storing auth data in localStorage:', error);
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;

      // Remove from localStorage
      try {
        localStorage.removeItem('authData');
      } catch (error) {
        console.error('Error removing auth data from localStorage:', error);
      }
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };

      // Update localStorage
      try {
        const authData = localStorage.getItem('authData');
        if (authData) {
          const parsed = JSON.parse(authData);
          parsed.user = { ...parsed.user, ...action.payload };
          localStorage.setItem('authData', JSON.stringify(parsed));
        }
      } catch (error) {
        console.error('Error updating auth data in localStorage:', error);
      }
    },
  },
});

export const { setMode, login, logout, updateUser } = globalSlice.actions;

export default globalSlice.reducer;
