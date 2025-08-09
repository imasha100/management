import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword(!showPassword);

  const handleLogin = () => {
    // In a real application, you would send these credentials to a backend API for verification.
    // For this example, we're using hardcoded values.
    const admin = { email: 'admin@gmail.com', password: 'admin123' };
    const employee = { email: 'employee@gmail.com', password: 'emp123' };

    if (email === admin.email && password === admin.password) {
      // If admin credentials are correct, set role and navigate
      onLoginSuccess('admin');
      navigate('/'); // Navigates to the root, which App.js will then route to DashboardA
    } else if (email === employee.email && password === employee.password) {
      // If employee credentials are correct, set role and navigate
      onLoginSuccess('employee');
      navigate('/'); // Navigates to the root, which App.js will then route to EmployeeDash
    } else {
      // If credentials do not match any predefined user, show an error
      alert('Invalid credentials');
      // The user remains on the login page
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <div className="w-full max-w-md p-8 border rounded shadow-md">
        <h2 className="text-3xl font-semibold text-center mb-6">Login</h2>
        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-2 mb-4 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="relative mb-2">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            className="w-full px-4 py-2 border rounded pr-10"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={togglePassword}
            className="absolute inset-y-0 right-0 pr-3 text-gray-600"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        <div className="text-right text-sm mb-4 text-gray-600">Forgot Password?</div>
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-500 text-white py-2 rounded-full hover:bg-indigo-600 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}