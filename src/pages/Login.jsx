import { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await api.post('/login', { email, password });
    login(res.data.token);
    navigate('/tasks');
  };

  return (
    <form onSubmit={submit}>
        <div className="login-page">
            <div className="login-card">
             <h2>Login</h2>

                <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button>Login</button>
                <div className="login-footer">
                Don’t have an account? <a href="/register">Register</a>
            </div>
        </div>
        </div>

    </form>
  );
}

export default Login;
