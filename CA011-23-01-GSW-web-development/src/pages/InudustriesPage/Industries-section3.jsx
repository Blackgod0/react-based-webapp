import React from "react";
import IndustryCard2 from "../../components/common/IndustryCard/IndustyCard2";
import { Row, Col } from "react-bootstrap";
import './style/Industries-section3.scss'

const industriesData = [
  {
    heading: "Food",
    paragraph:
      "Involves the production, processing, distribution, and sale of food products for consumer consumption.",
  },
  {
    heading: "Construction",
    paragraph:
      "Covers the planning, design, building, and maintenance of infrastructure, residential, and commercial properties.",
  },
  {
    heading: "Banking",
    paragraph:
      "Provides financial services such as savings, loans, investments, and money management for individuals and businesses.",
    link: "/industries/financial-services",
  },
  {
    heading: "Oil & Gas",
    paragraph:
      "Focuses on the exploration, extraction, refining, and distribution of petroleum and natural gas resources.",
    link: "/industries/government",
  },
  {
    heading: "Automotive",
    paragraph:
      "Encompasses the design, manufacturing, marketing, and servicing of motor vehicles and related components.",
    link: "/industries/healthcare",
  },
  {
    heading: "Retail",
    paragraph:
      "Involves selling goods and services directly to consumers through physical stores or online platforms.",
    link: "/industries/technology",
  },
  {
    heading: "Logistics",
    paragraph:
      "Manages the transportation, storage, and flow of goods, services, and information across supply chains.",
    link: "/industries/technology",
  },
  {
    heading: "Travel & Hospitality",
    paragraph:
      "Includes services related to tourism, accommodation, food service, and transportation for travelers and guests.",
    link: "/industries/technology",
  },
];

const IndustriesSection3 = () => {
  return (
    <div
  className="container-fluid py-5"
  style={{ backgroundColor: "#efefef" }}
>
  <div className="text-center mb-5">
    <h2>Explore the industries we serve</h2>
    <p className="text-muted custom-side-padding">
  To provide the most impactful services to our clients, we divide our deep subject matter expertise and innovative solutions into six industries and twenty sectors. Learn more about how we can help you navigate your most pressing business matters with an approach rooted in your specific situation.
    </p>
  </div>
  <div className="d-flex justify-content-center">
    <Row xs={1} md={2} lg={3} className="g-5" style={{ maxWidth: "1200px" }}>
      {industriesData.map((industry, idx) => (
        <Col key={idx}>
          <IndustryCard2
            heading={industry.heading}
            paragraph={industry.paragraph}
            // link={industry.link}
          />
        </Col>
      ))}
    </Row>
  </div>
</div>

  );
};

export default IndustriesSection3;
