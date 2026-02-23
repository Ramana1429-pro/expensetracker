import { useState } from "react";
import { useDispatch } from "react-redux";
import { createExpense } from "../features/expenses/expenseSlice"; 
import { useNavigate } from "react-router-dom";
import { AppDispatch } from "../app/store";
import toast from 'react-hot-toast'; 
import "../styles/addExpense.css";

export default function AddExpense() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      setError("Title is required!");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount!");
      return;
    }

    setError("");

    const newExpense = {
      // Note: The API will likely assign its own ID, but we provide one for initial state
      id: Date.now().toString(), 
      title,
      amount: Number(amount),
      category,
      date: new Date().toISOString(),
    };

    // Change: Dispatch createExpense to trigger the axios API call
    dispatch(createExpense(newExpense));

    // Show the success popup
    toast.success("Added successfully! ");

    // Wait 800ms so user sees the popup before the page changes
    setTimeout(() => {
      navigate("/expenses");
    }, 800);
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2 className="page-title">Add Expense</h2>

        {error && (
          <div style={{ 
            color: "#d32f2f", 
            backgroundColor: "#fdecea", 
            padding: "10px", 
            borderRadius: "5px", 
            textAlign: "center", 
            marginBottom: "15px",
            border: "1px solid #d32f2f"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="expense-form" noValidate> 
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => {
                setTitle(e.target.value);
                if(error) setError(""); 
            }}
            className="form-input"
          />

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => {
                setAmount(e.target.value);
                if(error) setError(""); 
            }}
            className="form-input"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-select"
          >
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
          </select>

          <button type="submit" className="add-btn">
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}