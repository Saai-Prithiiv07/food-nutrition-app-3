const STORAGE_KEY = 'foodfacts_saved_meals';

export function loadSavedState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Unable to load saved items from localStorage', error);
    return [];
  }
}

export function saveSavedState(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Unable to save items to localStorage', error);
  }
}
