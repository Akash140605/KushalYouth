import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    expiresAt: null, // user expire hone ka time
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      // abhi se 24 ghante baad ka expiry set karo
      state.expiresAt = Date.now() + 120 * 24 * 60 * 60 * 1000;
    },
    clearUser: (state) => {
      state.user = null;
      state.expiresAt = null;
    },
    checkExpiry: (state) => {
      if (state.expiresAt && Date.now() > state.expiresAt) {
        // expire ho gaya
        state.user = null;
        state.expiresAt = null;
      }
    },
  },
});

export const { setUser, clearUser, checkExpiry } = authSlice.actions;
export default authSlice.reducer;