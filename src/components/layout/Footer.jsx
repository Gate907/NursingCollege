import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} Gov. Nursing Medical College</p>
        <nav aria-label="Footer">
          <a href="#" aria-label="Privacy Policy">Privacy</a>
          <a href="#" aria-label="Terms of Use">Terms</a>
          <a href="#" aria-label="Contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;

