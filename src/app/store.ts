import { configureStore, combineReducers } from "@reduxjs/toolkit";
import expenseReducer from "../features/expenses/expenseSlice";
import authReducer from "../features/auth/authSlice";

/* Load state from localStorage */
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("appState");
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
};

/* Save state to localStorage */
const saveState = (state: any) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("appState", serializedState);
  } catch {}
};

const rootReducer = combineReducers({
  expenses: expenseReducer,
  auth: authReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState(store.getState());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
