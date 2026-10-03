import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { user: null },

  reducers: {
    setUser: (state, action) => {
      const user = { ...action.payload };
      user.displayName = `${user?.basicInfo?.name}`;
      state.user = user;
    },

    logout: (state) => {
      console.log('userSlice - Logging out');
      state.user = null;
    },
  },
});

export const { setUser, logout } = userSlice.actions;
export const selectUser = (state) => state.user.user;

export default userSlice.reducer;

