import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav>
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
    </nav>
  );
}

export default Navbar;
