import React from 'react';
import './WidgetPanel.css';

const Widget = ({ title, children }) => (
  <div className="widget">
    <h3>{title}</h3>
    {children}
  </div>
);

const WidgetPanel = () => {
  return (
    <div className="widget-panel">
      <h2>Widgets</h2>
      <Widget title="Study Timer">
        <p>25:00</p>
      </Widget>
      <Widget title="Today's Goal">
        <p>Finish Chapter 3</p>
      </Widget>
      <Widget title="Music Player">
        <p>Lofi Hip Hop Radio</p>
      </Widget>
    </div>
  );
};

export default WidgetPanel;