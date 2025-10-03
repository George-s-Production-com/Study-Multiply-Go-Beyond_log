import React from 'react';
import './Profile.css';

const Profile = () => {
  return (
    <div className="profile">
      <div className="profile-header">
        <img src="https://i.pravatar.cc/100?u=a042581f4e29026704d" alt="Avatar" className="avatar" />
        <div className="profile-info">
          <h3>Jules Doe</h3>
          <p>Online</p>
        </div>
      </div>
      <div className="profile-status">
        <p>"Focused on my React project. Let's get this done! 🚀"</p>
      </div>
    </div>
  );
};

export default Profile;