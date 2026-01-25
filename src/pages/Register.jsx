import { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submit = async (e) => {
    setLoading(true);
    setErrors({});

    try {
        e.preventDefault();
        await api.post('/register', { name, email, password });
        navigate('/login');
    } catch (error) {
        if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors);
        }
    }
  };

  return (
    <form onSubmit={submit}>
        <div className="register-page">
            <div className="register-card">
                <h2>Create Account</h2>

                <input placeholder="Name" onChange={(e) => setName(e.target.value)} />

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
                <button>Register</button>
              <div className="register-footer">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>
    </div>

    </form>
  );
}

export default Register;
