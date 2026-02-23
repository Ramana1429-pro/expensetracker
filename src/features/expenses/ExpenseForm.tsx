import { useState } from "react";
import { useDispatch } from "react-redux";
import { createExpense } from "./expenseSlice"; 
import { AppDispatch } from "../../app/store";
import "../../styles/app.css";

export default function ExpenseForm() {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !amount) return;

    // Dispatch createExpense
    dispatch(
      createExpense({
        id: Date.now().toString(),
        title,
        amount: Number(amount),
        category,
        date: new Date().toISOString(),
      })
    );

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  return (
    <div className="form-container">
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit} className="expense-form">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
        </select>

        <button type="submit">Add</button>
      </form>
    </div>
  );
}