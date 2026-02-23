import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { loadUserExpenses } from "../features/expenses/expenseSlice";
import { useNavigate } from "react-router-dom";
import { AppDispatch } from "../app/store";
import "../styles/login.css";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    let isValid = true;

    // Clear previous errors
    setUsernameError("");
    setPasswordError("");

    /* ===== USERNAME VALIDATION ===== */
    if (!username.trim()) {
      setUsernameError("Username is required");
      isValid = false;
    } else if (username.length < 3) {
      setUsernameError("Username must be at least 3 characters");
      isValid = false;
    }

    /* ===== ADVANCED PASSWORD VALIDATION ===== */
    // Regex: At least 1 Uppercase, 1 Number, 1 Special Character (@$!%*?&)
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!password.trim()) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      isValid = false;
    } else if (!passwordRegex.test(password)) {
      setPasswordError("Use Uppercase, Number & Special Character");
      isValid = false;
    }

    if (!isValid) return;

    const storedUsers = localStorage.getItem("users");
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const existingUser = users.find(
      (user: any) => user.username === username
    );

    if (existingUser) {
      if (existingUser.password !== password) {
        setPasswordError("Invalid password");
        return;
      }
    } else {
      users.push({ username, password });
      localStorage.setItem("users", JSON.stringify(users));
    }

    dispatch(login(username));
    localStorage.setItem("currentUser", username);

    const storedExpenses = localStorage.getItem(`expenses_${username}`);
    dispatch(
      loadUserExpenses(storedExpenses ? JSON.parse(storedExpenses) : [])
    );

    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        {/* ===== USERNAME ===== */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={usernameError ? "input-error" : ""}
        />
        {usernameError && <span className="error">{usernameError}</span>}

        {/* ===== PASSWORD ===== */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={passwordError ? "input-error" : ""}
          />

          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>
        {passwordError && <span className="error">{passwordError}</span>}

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}