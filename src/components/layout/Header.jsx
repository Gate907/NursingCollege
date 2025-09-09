import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="brand">
          <div className="brand__logo" aria-hidden="true">🏥</div>
          <div>
            <h1 className="brand__title">Gov. Nursing Medical College</h1>
            <p className="brand__subtitle">Excellence in Nursing Education & Community Care</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

