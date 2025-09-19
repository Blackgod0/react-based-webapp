// AboutSection.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import aboutImage from "../../assets/images/videoimag.jpg"; // Adjust path based on your structure
import './styles/About-section2.scss'
const AboutSection2 = () => {
  return (
    <Container className="py-5 about-section2">
      <Row className="align-items-center">
        <Col md={7}>
          <h2 className="mb-4 display-6">
            Where operational excellence meets digital innovation
          </h2>
          <p className="mb-3">
            When it comes to enterprise transformation, Glisten InfoTech helps
            organizations maximize value through deep ERP expertise and next-gen
            digital solutions. Our services are designed to fuel functional
            excellence and drive long-term growth.
          </p>
          <p>
            With proven experience across financials, manufacturing (both OPM &
            Discrete), supply chain, planning, and BI solutions, our consultants
            deliver more than just technology. We bring a strategic blend of domain
            knowledge, change management, and cloud innovation—tailored for your
            success.
          </p>
          <p>
            Our commitment goes beyond implementation. We build strong customer
            partnerships by understanding your needs and delivering best-in-class
            solutions, supported by 30+ years of combined leadership expertise. At
            Glisten, we believe empowered teams create satisfied customers. That’s
            why we foster excellence through collaboration, knowledge sharing, and
            a culture that puts people first.
          </p>
        </Col>
        <Col md={5} className="text-center">
          <img
            src={aboutImage}
            alt="About Us"
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "360px", objectFit: "cover" }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default AboutSection2;