import React from "react";
import { useParams } from "react-router-dom";
import { serviceHeroData } from "../ServicePage/serviceSectionData";

const ServiceHeroSection = () => {
  const { slug } = useParams();
  const heroContent = serviceHeroData.find(item => item.slug === slug);

  if (!heroContent) return <div className="text-center p-5">Service not found</div>;

  return (
    <div
      className="text-white d-flex align-items-center"
      style={{
        backgroundImage: `url(${heroContent.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        padding: "2rem",
      }}
    >
      <div className="container">
        <h1 className="display-4 fw-bold">{heroContent.heading}</h1>
        <p className="lead">{heroContent.description}</p>
      </div>
    </div>
  );
};

export default ServiceHeroSection;
