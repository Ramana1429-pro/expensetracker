import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import { removeExpense } from "../features/expenses/expenseSlice"; 
import emptyGif from "../assets/empty-state.gif";
import toast from 'react-hot-toast';
import "../App.css"; 

export default function Expenses() {
  const dispatch = useDispatch<AppDispatch>();

  const expenses = useSelector(
    (state: RootState) => state.expenses.expenses
  );

  const handleDelete = (id: string) => {
    dispatch(removeExpense(id));
    toast.error("Deleted successfully", {
      icon: '🗑️',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  return (
    <div className="page">
      <h2 className="page-title">All Expenses</h2>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <img src={emptyGif} alt="No expenses" className="empty-gif" />
          <h3>No expenses yet</h3>
          <p>Start by adding your first expense.</p>
        </div>
      ) : (
        /* ✅ The table-container is now the only scrollable area */
        <div className="table-container">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount (₹)</th>
                <th>Category</th>
                <th>Date</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((exp) => {
                const dateObj = new Date(exp.date);

                return (
                  <tr key={exp.id}>
                    <td>{exp.title}</td>
                    <td>{exp.amount}</td>
                    <td>{exp.category}</td>
                    <td>{dateObj.toLocaleDateString()}</td>
                    <td>{dateObj.toLocaleTimeString()}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(exp.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}