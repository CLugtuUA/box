// src/Header.jsx
import React from 'react';

const Header = ({ surname }) => {
  return (
    <nav style={{ 
      width: '100%', 
      padding: '1rem', 
      textAlign: 'center', 
      borderBottom: '1px solid #eaeaea' 
    }}>
      <h1>Student: {surname}</h1>
    </nav>
  );
};

export default Header;