import React, { useState } from 'react';
import Navbar from './Navbar';
import Login from './Login';
import Signup from './Signup';
import './App.css';

function App() {

  const [currentView, setCurrentView] = useState('login');

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <Navbar setCurrentView={setCurrentView} />
      {currentView === 'login' && <Login setCurrentView={setCurrentView} />}
      {currentView === 'signup' && <Signup setCurrentView={setCurrentView} />}
    </div>
  );
}

export default App;