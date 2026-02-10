// src/Box.jsx
import React from 'react';

const Box = ({ subjectCode }) => {
  const boxStyle = {
    backgroundColor: '#FFC0CB', // Required Pink Hex
    width: '300px',
    height: '200px',
    margin: '40px auto',
    display: 'flex',          // Center alignment
    justifyContent: 'center', // Horizontal center
    alignItems: 'center',     // Vertical center
    borderRadius: '12px',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };

  return (
    <div style={boxStyle}>
      {subjectCode}
    </div>
  );
};

export default Box;
