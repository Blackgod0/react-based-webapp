// CloudServiceSection.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import cloudImage from "../../assets/images/bg-service.jpg"; // Ensure this path is correct

const OracleServie = () => {
  return (
    <Container className="py-5">
      <Row className="align-items-center">
        {/* Text Section */}
        <Col lg={6}>
         
        <h2 className="mb-4 fw display-6">Achieve operational excellence with Oracle ERP services</h2>
          <p>
            Glisten’s Oracle ERP services help organizations modernize, optimize, and transform their enterprise operations. Our certified experts deliver end-to-end implementation and support services for Oracle E-Business Suite (EBS) and Fusion Cloud, ensuring a smooth transition and sustained business value.
          </p>
          <p>
            Whether you're deploying a new instance, migrating from EBS to Fusion Cloud, or enhancing your current ERP environment, our team combines technical depth with functional expertise to align the solution with your industry-specific needs.
          </p>
          <p>
            Our services span project planning, configuration, data migration, integration, testing, go-live support, and ongoing managed services. We also provide custom enhancements and change management to maximize user adoption and ROI.
          </p>
          <p>
            With 30+ years of collective experience, we bring strategic insight and hands-on support to help you achieve ERP excellence—faster, smarter, and more securely.
          </p>
        </Col>

        {/* Image Section */}
        <Col lg={6} className="text-center">
          <img
            src={cloudImage}
            alt="Oracle ERP Services"
            className="img-fluid rounded shadow"
          />
        </Col>
      </Row>
    </Container>
  );
};

export default OracleServie;
