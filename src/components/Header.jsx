import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <img src="/images/icons/sparklink_logo.png" alt="Spark Link" className="logo-image" />
        <div className="logo-text">Spark Link</div>
      </div>
      <div className="header-right">
        <a 
          href="https://www.instagram.com/yurika_sekine/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="contact-button"
        >
          問い合わせ
        </a>
      </div>
    </header>
  );
};

export default Header;

