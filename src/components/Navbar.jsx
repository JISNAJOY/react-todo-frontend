import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">TodoApp</span>
      </div>

      <div className="nav-right">
        {token ? (
          <>
            <Link to="/tasks">Tasks</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
