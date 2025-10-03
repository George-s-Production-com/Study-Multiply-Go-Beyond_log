import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <div className="header">
      <div className="logo">StudyTogether</div>
      <nav>
        <a href="#">Home</a>
        <a href="#">Timeline</a>
        <a href="#">Community</a>
        <a href="#">Ranking</a>
      </nav>
    </div>
  );
};

export default Header;