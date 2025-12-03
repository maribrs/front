import React from 'react';
import Sidebar from './freelacers/perfil/sidebar';
import Home from './pages/Home';
import './styles/App.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Home />
    </div>
  );
}

export default App;


