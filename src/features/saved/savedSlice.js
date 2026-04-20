import { createSlice } from '@reduxjs/toolkit';
import { loadSavedState } from '../../utils/localStorage.js';

const initialState = {
  items: loadSavedState(),
};

const savedSlice = createSlice({
  name: 'saved',
  initialState,
  reducers: {
    addSaved(state, action) {
      const exists = state.items.some((meal) => meal.idMeal === action.payload.idMeal);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeSaved(state, action) {
      state.items = state.items.filter((meal) => meal.idMeal !== action.payload);
    },
  },
});

export const { addSaved, removeSaved } = savedSlice.actions;
export default savedSlice.reducer;
