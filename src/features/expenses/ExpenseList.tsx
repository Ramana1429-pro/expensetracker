import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../app/store";
import { removeExpense } from "./expenseSlice"; 

export default function ExpenseList() {
  const dispatch = useDispatch<AppDispatch>();

  const expenses = useSelector(
    (state: RootState) => state.expenses.expenses
  );

  const handleDelete = (id: string) => {
    dispatch(removeExpense(id));
  };

  return (
    /* ✅ This container will now strictly control the internal scroll */
    <div className="table-container">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount (₹)</th>
            <th>Category</th>
            <th>Date</th>
            <th>Time</th>
            <th></th>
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

      {expenses.length === 0 && (
        <p className="no-expense">No expenses added yet.</p>
      )}
    </div>
  );
}