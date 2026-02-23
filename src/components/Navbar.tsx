import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../app/store";
import { logout } from "../features/auth/authSlice";
import "../styles/navbar.css";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, username } = useSelector(
    (state: RootState) => state.auth
  );

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {isAuthenticated && (
        <>
          <div className="nav-links">
            {/* Dashboard: Path updated to /dashboard to match App.tsx redirect */}
            <NavLink
              to="/dashboard"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/add"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Add Expense
            </NavLink>

            <NavLink
              to="/expenses"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Expenses
            </NavLink>

            <NavLink
              to="/reports"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Reports
            </NavLink>
          </div>

          <div className="nav-user">
            <span>Welcome, {username}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </>
      )}
    </nav>
  );
}