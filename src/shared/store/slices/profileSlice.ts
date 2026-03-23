import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TUser = {
  userid: string;
  name: string;
  email: string;
};

export interface ProfileState {
  user: TUser | null;
  isLoading: boolean;
  error: string | null;
  isSuccess: boolean;
  isAuthenticated: boolean;
  isAuthChecked: boolean;
}

export const initialState: ProfileState = {
  user: null,
  isLoading: false,
  error: null,
  isSuccess: false,
  isAuthenticated: false,
  isAuthChecked: false,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthChecked = true;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
    setAuthData: (state, action: PayloadAction<TUser>) => {
      state.user = action.payload;
      state.isLoading = false;
      state.isAuthChecked = true;
      state.isAuthenticated = true;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setAuthData, setLoading, logout } = profileSlice.actions;
export default profileSlice.reducer;
