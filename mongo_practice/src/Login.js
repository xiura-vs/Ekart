import React, { useState } from 'react';
import './Login.css';

function Login({ setCurrentView }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // 1. Add 'async' to handle the network request
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // 2. Send the login data to your Node server
            const response = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            // 3. Wait for the server's answer
            const data = await response.json();

            // 4. Check if the login was successful
            if (response.ok) {
                // We use data.user.name because our backend sent the name back!
                alert(`Welcome back, ${data.user.name}! 🎉`);

                // Eventually, you will change the screen to a Dashboard or Home page here:
                // setCurrentView('home'); 
            } else {
                // If they type the wrong password or an unregistered email
                alert(`Login Failed: ${data.message}`);
            }

        } catch (error) {
            console.error("Network Error:", error);
            alert("Could not connect to the server. Is your backend running?");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title"> Login </h2>

                <form onSubmit={handleSubmit} className="login-form">

                    <div className="input-group">
                        <label className="login-label">Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="login-input"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="login-label">Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="login-input"
                            required
                        />
                    </div>
                    <div className="login-footer">
                        <p style={{ margin: 0 }}>
                            Don't have an account?{' '}
                            <span
                                className="login-link"
                                onClick={() => setCurrentView('signup')}
                            >
                                Sign Up
                            </span>
                        </p>
                    </div>

                    <button type="submit" className="login-button">Login</button>

                </form>
            </div>
        </div>
    );
}

export default Login;