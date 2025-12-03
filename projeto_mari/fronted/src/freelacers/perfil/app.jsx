
import React from 'react';
import Sidebar from './sidebar.jsx';
import Home from './home.jsx';
import css from'./styles.css';
import ProfileCard from './profilecard.jsx';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Home />
      <css />
      <ProfileCard/>
    </div>
  );
}

export default App;

