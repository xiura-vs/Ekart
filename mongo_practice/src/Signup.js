import React, { useState } from 'react';
import './Signup.css';

function Signup({ setCurrentView }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', 
        },
        body: JSON.stringify({ name, email, password }), 
      });
      const data = await response.json();
      if (response.ok) {
        alert("Account created successfully! 🎉");
        setCurrentView('login'); 
      } else {
        alert(`Error: ${data.message}`);
      }

    } catch (error) {
      console.error("Network Error:", error);
      alert("Could not connect to the server. Is your backend running?");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Create Account</h2>

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="input-group">
            <label className="signup-label">Full Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="signup-input" required />
          </div>

          <div className="input-group">
            <label className="signup-label">Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="signup-input" required />
          </div>

          <div className="input-group">
            <label className="signup-label">Password:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="signup-input" required />
          </div>

          <div className="input-group">
            <label className="signup-label">Confirm Password:</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="signup-input" required />
          </div>

          <button type="submit" className="signup-button">Sign Up</button>
        </form>

        <div className="signup-footer">
          <p>
            Already have an account?
            <span className="signup-link" onClick={() => setCurrentView('login')}> Login here</span>
          </p>
        </div>

      </div>
    </div>
  );
}
export default Signup;
