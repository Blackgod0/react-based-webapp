import React from 'react';
import IndustryCard from '../../components/common/IndustryCard/IndustryCard';
import './styles/service-section4.scss';

const servicesData = [
  { text: 'Cloud Computing', icon: 'bi-arrow-right', link: '/services/cloud-computing' },
  { text: 'Oracle EBS & Fusion Cloud', icon: 'bi-arrow-right', link: '/services/oracle-ebs-fusion' },
  { text: 'SAP Implementation & Support', icon: 'bi-arrow-right', link: '/services/sap-implementation' },
  { text: 'Salesforce', icon: 'bi-arrow-right', link: '/services/salesforce' },
  { text: 'ERP Process Re-Engineering', icon: 'bi-arrow-right', link: '/services/erp-reengineering' },
  { text: 'Financial Management', icon: 'bi-arrow-right', link: '/services/financial-management' },
  { text: 'Planning (Hyperion)', icon: 'bi-arrow-right', link: '/services/hyperion-planning' },
  { text: 'ERP & Fusion Integration', icon: 'bi-arrow-right', link: '/services/erp-integration' },
  { text: 'Custom Applications & Devices', icon: 'bi-arrow-right', link: '/services/custom-enterprise-apps' }
];

const ServicesSection4 = () => {
  return (
    <div className="container py-5 service-section4" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 className="mb-5 heading">Explore our other services</h1>
      <div className="row g-4">
        {servicesData.map((item, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={index}>
            <IndustryCard text={item.text} icon={item.icon} link={item.link} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection4;
