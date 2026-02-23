import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Expense } from "../../types/expense";
import { 
  fetchExpensesAPI, 
  createExpenseAPI, 
  removeExpenseAPI 
} from "../../services/expenseAPI";

export const getExpenses = createAsyncThunk("expenses/get", async () => {
  return await fetchExpensesAPI();
});

export const createExpense = createAsyncThunk("expenses/create", async (expense: Expense) => {
  // it calls createExpenseAPI
  return await createExpenseAPI(expense);
});

export const removeExpense = createAsyncThunk("expenses/remove", async (id: string) => {
  // it calls removeExpenseAPI
  await removeExpenseAPI(id);
  return id; 
});

export interface ExpenseState {
  expenses: Expense[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: ExpenseState = {
  expenses: [],
  status: "idle",
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    loadUserExpenses: (state, action: PayloadAction<Expense[]>) => {
      state.expenses = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getExpenses.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getExpenses.fulfilled, (state) => {
        state.status = "succeeded";
        // We leave state.expenses alone here to keep the list clean of dummy data
      })
      .addCase(createExpense.fulfilled, (state, action) => {
        state.expenses.push(action.payload);
        const username = localStorage.getItem("currentUser");
        if (username) {
          localStorage.setItem(`expenses_${username}`, JSON.stringify(state.expenses));
        }
      })
      .addCase(removeExpense.fulfilled, (state, action) => {
        state.expenses = state.expenses.filter((exp) => exp.id !== action.payload);
        const username = localStorage.getItem("currentUser");
        if (username) {
          localStorage.setItem(`expenses_${username}`, JSON.stringify(state.expenses));
        }
      });
  },
});

export const { loadUserExpenses } = expenseSlice.actions;
export default expenseSlice.reducer;