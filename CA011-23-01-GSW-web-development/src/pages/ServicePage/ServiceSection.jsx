import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ServicesCard from "../../components/common/services-card/services-card";
import './styles/serviceSection.scss';

const ServicePage = ({ service }) => {
  if (!service) return <p className="text-center py-5">Service not found</p>;

  return (
    <Container className="py-5 service-page">
      <Row className="align-items-center">
        <Col lg={6} className="text-lg-start">
          <h2 className="mb-4 fw display-6">{service.title}</h2>

          {service.paragraphs &&
            service.paragraphs.map((para, idx) => (
              <p key={idx} className="text-muted">{para}</p>
            ))}
        </Col>

        <Col lg={6} className="text-center mt-4 mt-lg-0">
          <img
            src={service.side_image}
            alt="Service"
            className="img-fluid rounded shadow"
          />
        </Col>
      </Row>

      {/* Subsections as cards */}
      {service.subSections && (
  <div className="mt-5" >
    <h1 className="mb-5 service-section-title">
      Explore Our Services
    </h1>
    <Row className="g-5 justify-content-start cards">
      {service.subSections.map((sec, idx) => (
        <Col xs={12} sm={6} md={6} lg={4} xl={4} key={idx}>
          <ServicesCard title={sec.subheading} description={sec.description} />
        </Col>
      ))}
    </Row>
  </div>
)}


    </Container>
  );
};

export default ServicePage;
