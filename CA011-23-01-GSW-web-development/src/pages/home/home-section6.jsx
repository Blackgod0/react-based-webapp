import React from "react";
import './home-styles/home-section6.scss';
import { 
  FaUtensils, FaHardHat, FaUniversity, FaGasPump, 
  FaCar, FaStore, FaTruck, FaBus 
} from "react-icons/fa";

import CategoryCard from "../../components/common/category-card/category-card";
const industries = [
  { label: "Food", Icon: FaUtensils },
  { label: "Construction", Icon: FaHardHat },
  { label: "Banking", Icon: FaUniversity },
  { label: "Oil & Gas", Icon: FaGasPump },
  { label: "Automotive", Icon: FaCar },
  { label: "Retail", Icon: FaStore },
  { label: "Logistics", Icon: FaTruck },
  { label: "Travel & Hospitality", Icon: FaBus },
];


const HomeSection6 = () => {
  return (
    <div className="home-section6">
      <div className="home-section6__left">
        <h2>Industry Expertise</h2>
        <p>
          We leverage our deep industry expertise to deliver tailored ERP solutions, cloud computing,
          and automation services designed to streamline operations, enhance productivity, and drive
          digital transformation.
        </p>
      </div>

      <div className="home-section6__right">
        {industries.map((industry, index) => (
          <CategoryCard key={index} label={industry.label} Icon={industry.Icon} />
        ))}
      </div>
    </div>
  );
};

export default HomeSection6;
