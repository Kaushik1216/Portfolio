import { createSlice } from '@reduxjs/toolkit';

const getInitialMode = () => {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  }
  return 'dark';
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: getInitialMode(),
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('portfolio-theme', state.mode);
      }
    },
    setTheme: (state, action) => {
      state.mode = action.payload === 'light' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('portfolio-theme', state.mode);
      }
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
