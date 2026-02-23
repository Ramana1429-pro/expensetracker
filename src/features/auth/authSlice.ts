import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  isAuthenticated: boolean;
  username: string;
}

/* Restore saved user on refresh */
const savedUser = localStorage.getItem("currentUser");

const initialState: AuthState = {
  isAuthenticated: savedUser ? true : false,
  username: savedUser ? savedUser : "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = true;
      state.username = action.payload;

      /* Save user */
      localStorage.setItem("currentUser", action.payload);
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.username = "";

      /* Remove saved user */
      localStorage.removeItem("currentUser");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
