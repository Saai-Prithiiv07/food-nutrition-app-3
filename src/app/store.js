import { configureStore } from '@reduxjs/toolkit';
import savedReducer from '../features/saved/savedSlice.js';
import { saveSavedState } from '../utils/localStorage.js';

const store = configureStore({
  reducer: {
    saved: savedReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();
  saveSavedState(state.saved.items);
});

export default store;
