// src/components/Login.jsx
import React, { useState } from 'react';
import api from '../axios/index.js';
import { useNavigate, Link } from 'react-router-dom';
import "../App.css";
const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/login', {
        username,
        password,
      });
      localStorage.setItem('token', response.data.token);
      setError('');
      navigate('/home');
    } catch (error) {
      setError('Đăng nhập thất bại! Kiểm tra thông tin đăng nhập.');
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="container">
      <h2>Đăng nhập</h2>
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
          <label htmlFor="password">Mật khẩu:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Đăng nhập</button>
      </form>
      <Link to="/register" className="link">
        Chưa có tài khoản? Đăng ký
      </Link>
    </div>
  );
};

export default Login;