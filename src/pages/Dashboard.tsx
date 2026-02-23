import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { useState } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const expenses = useSelector((state: RootState) => state.expenses.expenses);
  const username = useSelector((state: RootState) => state.auth.username);

  const [monthlyLimit, setMonthlyLimit] = useState(() => {
    const saved = localStorage.getItem(`budget_${username}`);
    return saved ? Number(saved) : 10000;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempLimit, setTempLimit] = useState(monthlyLimit.toString());
  
  // ✅ 1. ADD THIS STATE
  const [isHovering, setIsHovering] = useState(false);

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = monthlyLimit - total;
  const percentage = Math.min((total / monthlyLimit) * 100, 100);

  const handleSaveBudget = () => {
    const newLimit = Number(tempLimit);
    if (newLimit > 0) {
      setMonthlyLimit(newLimit);
      localStorage.setItem(`budget_${username}`, newLimit.toString());
      setIsEditing(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Dashboard</h2>
        <div className="budget-setter">
          {isEditing ? (
            <div className="budget-input-group">
              <input 
                type="number" 
                value={tempLimit} 
                onChange={(e) => setTempLimit(e.target.value)}
                className="budget-input"
                autoFocus
              />
              <button onClick={handleSaveBudget} className="save-budget-btn">Save</button>
              <button onClick={() => setIsEditing(false)} className="cancel-budget-btn">Cancel</button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="edit-budget-btn">
              ✏️ Set Monthly Budget
            </button>
          )}
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-title">Total Spent</div>
          <div className="stat-value">₹{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-title">Remaining Budget</div>
          <div className="stat-value" style={{ color: remaining < 0 ? "#ff4d4d" : "#2ecc71" }}>
            ₹{remaining}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-title">Monthly Budget</div>
          <div className="stat-value">₹{monthlyLimit}</div>
        </div>
      </div>

      <div className="progress-card">
        {/* ✅ 2. REMOVED PERCENTAGE FROM TITLE */}
        <div className="progress-title">Budget Usage</div>

        <div className="progress-scale">
          <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
        </div>

        {/* ✅ 3. ADDED HOVER LISTENERS HERE */}
        <div 
          className="progress-container"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div
            className="progress-bar"
            style={{
              width: `${percentage}%`,
              background: total > monthlyLimit
                  ? "linear-gradient(90deg, #ff4d4d, #ff0000)"
                  : "linear-gradient(90deg, #1e90ff, #00c6ff)",
            }}
          />

          {/* ✅ 4. TOOLTIP LOGIC */}
          {isHovering && (
            <div 
              className="usage-tooltip" 
              style={{ left: `${percentage}%` }}
            >
              {percentage.toFixed(0)}%
            </div>
          )}
        </div>

        {total > monthlyLimit && (
          <div className="warning-box">
            ⚠️ Warning: Monthly limit of ₹{monthlyLimit} exceeded!
          </div>
        )}
      </div>
    </div>
  );
}