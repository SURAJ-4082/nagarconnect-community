import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type User = {
  _id?: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  role?: string;
  avatar?: string;
  googleId?: string;
  isProfileComplete?: boolean;
  createdAt?: string;
  issue?: any[];
};

type AuthState = {
  user: User | null;
  isInitialized: boolean;
};

const initialState: AuthState = {
  user: null,
  isInitialized: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isInitialized = true;
    },
    logout: (state) => {
      state.user = null;
      state.isInitialized = true;
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
