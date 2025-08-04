import { createSlice } from '@reduxjs/toolkit';

// Initial state for the auth slice

const storedUser=localStorage.getItem("user")
const initialState = {
  user: storedUser || null,
  isAuthenticated: storedUser ? true :false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    Signin: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("user",JSON.stringify(state.user))
    },
  
    // Action to log out
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user");
    },
  },
});

// Export the actions to use them in components
export const {Signin, logout } = authSlice.actions;

// Export the reducer to add it to the store
export default authSlice.reducer;