// src/components/Register.jsx
import React, { useState } from 'react';
import api from '../axios/index.js';
import { useNavigate, Link } from 'react-router-dom';
import "../App.css";

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register', {
        username,
        email,
        password,
      });
      navigate('/login');
      setError('');
      
    } catch (error) {
      setError('Đăng ký thất bại! Tên đăng nhập có thể đã tồn tại.');
      console.error('Register failed:', error);
    }
  };

  return (
    <div className="container">
      <h2>Đăng ký</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Tên đăng nhập:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="username">Email:</label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mật khẩu:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Đăng ký</button>
      </form>
      <Link to="/login" className="link">
        Đã có tài khoản? Đăng nhập
      </Link>
    </div>
  );
};

export default Register;