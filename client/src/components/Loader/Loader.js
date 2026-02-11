import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="loader-logo">
          <span className="loader-bracket">&lt;</span>
          <span className="loader-name">Portfolio</span>
          <span className="loader-bracket">/&gt;</span>
        </div>
        <div className="loader-bar">
          <div className="loader-bar-fill"></div>
        </div>
        <div className="loader-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div className="loader-bg-circle loader-bg-circle-1"></div>
      <div className="loader-bg-circle loader-bg-circle-2"></div>
    </div>
  );
};

export default Loader;
