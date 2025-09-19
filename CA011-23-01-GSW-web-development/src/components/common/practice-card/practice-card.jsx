import React from 'react';
import './practice-card.scss';

const PracticeCard = ({ title, description, subservices = [] }) => {
  return (
    <div className="practice-card">
      <h4 className="practice-card__title">{title}</h4>
      <p className="practice-card__description">{description}</p>

      {Array.isArray(subservices) && subservices.length > 0 && (
        <ul className="practice-card__list">
          {subservices.map((item, idx) => (
            <li key={idx} className="practice-card__item">
              <strong>{item.heading}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PracticeCard;
