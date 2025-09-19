import React from "react";
import "./services-card.scss";

const ServicesCard = ({ title, description }) => {
  return (
    <div className="services-card">
      <h5 className="card-title">{title}</h5>
      <p className="card-description">{description}</p>
      <div className="card-footer">

      </div>
    </div>
  );
};

export default ServicesCard;
