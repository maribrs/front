
import React from 'react';
 import "./styles.css";

const ProfileCard = ({ text }) => (
  <div className="profile-card">
    <div className="user-icon">👤</div>
    <p>{text}</p>
    <div className="actions">
      <button>❤️</button>
      <button>💬</button>
    </div>
  </div>
);

export default ProfileCard;
