import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const IndustryCard = ({ text, icon, link }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-white rounded shadow-sm p-4 border-start border-5"
      style={{
        borderColor: '#ff8c3e',
        cursor: 'pointer',
        position: 'relative',
        transition: 'all 0.3s ease'
      }}
      onClick={() => navigate(link)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{text}</h5>
        <i className={`bi ${icon} fs-4 text-primary`}></i>
      </div>
      <div
        className="position-absolute start-0 bottom-0"
        style={{
          height: '3px',
          backgroundColor:' #4e43a6',
          width: hovered ? '100%' : '0',
          transition: 'width 0.3s ease'
        }}
      />
    </div>
  );
};

export default IndustryCard;
