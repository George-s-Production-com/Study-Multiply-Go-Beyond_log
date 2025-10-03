import React from 'react';
import Header from './components/Header/Header';
import WidgetPanel from './components/WidgetPanel/WidgetPanel';
import Profile from './components/Profile/Profile';
import FriendsList from './components/FriendsList/FriendsList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <div className="left-panel">
          <WidgetPanel />
        </div>
        <div className="right-panel">
          <Profile />
          <FriendsList />
        </div>
      </div>
    </div>
  );
}

export default App;