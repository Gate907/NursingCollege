import React from 'react';

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__left">
          <a href="tel:+919876543210">+91 98765 43210</a>
          <span className="divider">|</span>
          <a href="#">Student Satisfaction Survey</a>
        </div>
        <div className="topbar__right">
          <a href="#">Login</a>
          <span className="divider">|</span>
          <a href="#">Contact</a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

