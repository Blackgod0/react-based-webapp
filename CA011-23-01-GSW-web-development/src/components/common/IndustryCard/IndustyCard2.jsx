// IndustryCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./style/IndustryCard2.scss"; // Optional, just for hover effect if you ever need one

const IndustryCard2 = ({ heading, paragraph, link }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(link);
  };

  return (
    <div
      className="card h-100 border-0 shadow-sm text-center p-4"
      onClick={handleClick}
      style={{ cursor: "pointer" }}

      id="section2"
    >
      <div className="card-body">
        <h5 className="card-title position-relative d-inline-block pb-1">
          {heading}
          <div className="underline-on-hover"></div>
        </h5>
        <p className="card-text mt-3">{paragraph}</p>
      </div>
    </div>
  );
};

export default IndustryCard2;
