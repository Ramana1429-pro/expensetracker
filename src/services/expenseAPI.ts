import axios from "axios";
import { Expense } from "../types/expense";

// Using 'posts' as a proxy for 'expenses'
const API_URL = "https://jsonplaceholder.typicode.com/posts";

/**
 * FETCH EXPENSES
 * ✅ Change: Now returns an empty array to stop initial dummy data from showing.
 */
export const fetchExpensesAPI = async (): Promise<Expense[]> => {
  try {
    // We call the API to ensure connectivity, but return an empty list for a clean start.
    await axios.get(API_URL);
    return []; 
  } catch (error) {
    console.error("Error fetching expenses:", error);
    return []; // Return empty on error to prevent app crash
  }
};

/**
 * ADD EXPENSE (CREATE)
 * ✅ Change: Renamed to createExpenseAPI to match your Thunk naming.
 */
export const createExpenseAPI = async (expense: Expense): Promise<Expense> => {
  try {
    // We send the expense object to the API
    await axios.post(API_URL, expense);

    // We return the expense with a fresh UUID for the local state
    return {
      ...expense,
      id: crypto.randomUUID(), 
    };
  } catch (error) {
    console.error("Error adding expense:", error);
    throw error;
  }
};

/**
 * DELETE EXPENSE (REMOVE)
 * ✅ Change: Renamed to removeExpenseAPI to match your Thunk naming.
 */
export const removeExpenseAPI = async (id: string): Promise<string> => {
  try {
    // Sends the DELETE request to the mock server
    await axios.delete(`${API_URL}/${id}`);
    return id; 
  } catch (error) {
    console.error("Error deleting expense:", error);
    throw error;
  }
};