import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "./app/store";
import { loadUserExpenses } from "./features/expenses/expenseSlice"; // to avoid dummy data
import { Toaster } from "react-hot-toast"; 

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  const username = useSelector(
    (state: RootState) => state.auth.username
  );

  useEffect(() => {
    if (username) {
      // 1. Get the stored data for this specific user
      const storedExpenses = localStorage.getItem(`expenses_${username}`);
      
      // 2. Parse and load only their real data
      const initialData = storedExpenses ? JSON.parse(storedExpenses) : [];
      
      dispatch(loadUserExpenses(initialData));
      
      // ❌ We stop dispatching getExpenses() here because that brings in the random API data
    }
  }, [username, dispatch]);

  const hideNavbar = location.pathname === "/login";

  return (
    <>
      <Toaster 
        position="top-center" 
        reverseOrder={false} 
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            borderRadius: '10px',
          },
        }}
      />

      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/add" element={<ProtectedRoute><AddExpense /></ProtectedRoute>} />
        <Route path="/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;