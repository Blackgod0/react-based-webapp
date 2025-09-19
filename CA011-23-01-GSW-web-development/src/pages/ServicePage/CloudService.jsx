// CloudServiceSection.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import cloudImage from "../../assets/images/bg-service.jpg"; // Update path as needed

const CloudServiceSection = () => {
  return (
    <Container className="py-5">
      <Row className="align-items-center">
        {/* Text Section */}
        <Col lg={6}>
          <h2 className="mb-4 fw display-6">
            Experience agility and innovation with our Cloud Computing services
          </h2>
          <p>
            Glisten’s Cloud Computing services are built to empower organizations to innovate faster and operate smarter. From infrastructure modernization to ERP cloud migrations, our cloud strategy is focused on delivering measurable outcomes.
          </p>
          <p>
            Our team specializes in cloud-first ERP implementations, system upgrades, and data migration strategies across leading platforms like Oracle Fusion Cloud and SAP. We ensure your journey to the cloud is secure, scalable, and aligned with your business vision.
          </p>
          <p>
            Whether you’re migrating from legacy systems or optimizing your current cloud setup, we deliver a seamless experience—combining technology, industry insights, and execution excellence. Our experts work alongside you to build a resilient and future-ready cloud ecosystem that adapts as your enterprise evolves.
          </p>
          <p>
            We bring together cloud architecture, ERP integration, and automation to help you unlock performance, ensure compliance, and enhance user experiences—across functions, devices, and geographies.
          </p>
        </Col>

        {/* Image Section */}
        <Col lg={6} className="text-center">
          <img
            src={cloudImage}
            alt="Cloud Services"
            className="img-fluid rounded shadow"
          />
        </Col>
      </Row>
    </Container>
  );
};

export default CloudServiceSection;
