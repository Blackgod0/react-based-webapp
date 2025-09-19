// FeatureCard.jsx
import React from "react";
import './feature-card.scss';

const FeatureCard = ({ Icon, title, description, selected, onClick }) => {
  return (
    <div
      className={`feature-card ${selected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="feature-card__icon">
        <Icon />
      </div>
      <h4 className="feature-card__title">{title}</h4>
      <p className="feature-card__desc">{description}</p>
    </div>
  );
};

export default FeatureCard;
