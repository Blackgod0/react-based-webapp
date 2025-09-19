import React from "react";
import './category-card.scss';

const CategoryCard = ({ Icon, label }) => {
  return (
    <div className="category-card">
      <div className="category-card__icon">
        <Icon size={24} />
      </div>
      <div className="category-card__label">
        {label}
      </div>
    </div>
  );
};

export default CategoryCard;
