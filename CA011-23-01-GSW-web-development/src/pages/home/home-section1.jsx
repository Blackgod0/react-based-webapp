import React from "react";
import './home-styles/home-section1.scss';
import bgImage from "../../assets/images/background_image.png";
import newImage from "../../assets/images/homesection1_image.png";

const HomeSection1 = () => {
  return (
    <div className="home-section1">
      <div
        className="home-section1__background"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="home-section1__text">
          <p className="home-section1__heading">Empowering Business with Cutting-Edge ERP Solutions</p>
          <p className="home-section1__subheading">
          Trusted innovation to streamline operations, <br/>
          transform industries, and elevate experiences.
          </p>
        </div>

        <div className="home-section1__image">
          <img src={newImage} alt="Our Solutions" />
        </div>
      </div>
    </div>
  );
};

export default HomeSection1;
