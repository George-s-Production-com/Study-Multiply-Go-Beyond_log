import React from 'react';
import './FriendsList.css';

const friendsData = [
  { id: 1, name: 'Alice', status: 'Studying Math', avatar: 'https://i.pravatar.cc/50?u=a042581f4e29026704e' },
  { id: 2, name: 'Bob', status: 'Working on a project', avatar: 'https://i.pravatar.cc/50?u=a042581f4e29026704f' },
  { id: 3, name: 'Charlie', status: 'Reading a book', avatar: 'https://i.pravatar.cc/50?u=a042581f4e29026704a' },
  { id: 4, name: 'David', status: 'Coding a new feature', avatar: 'https://i.pravatar.cc/50?u=a042581f4e29026704b' },
];

const FriendItem = ({ friend }) => (
  <div className="friend-item">
    <img src={friend.avatar} alt={friend.name} className="friend-avatar" />
    <div className="friend-info">
      <h5>{friend.name}</h5>
      <p>{friend.status}</p>
    </div>
  </div>
);

const FriendsList = () => {
  return (
    <div className="friends-list">
      <h4>Friends Online</h4>
      {friendsData.map(friend => (
        <FriendItem key={friend.id} friend={friend} />
      ))}
    </div>
  );
};

export default FriendsList;