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

  const [errors, setErrors] = useState({});

  const submit = async (e) => {
  setErrors({});

  try {
      e.preventDefault();
      const res = await api.post('/login', { email, password });
      login(res.data.token);
      navigate('/tasks');
  } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors);
      }
  }
  };
  return (
    <form onSubmit={submit}>
        <div className="login-page">
            <div className="login-card">
             <h2>Login</h2>

                <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                {errors.email  && (
                    <p className="error">{errors.email [0]}</p>
                )}
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                {errors.password  && (
                    <p className="error">{errors.password [0]}</p>
                )}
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
