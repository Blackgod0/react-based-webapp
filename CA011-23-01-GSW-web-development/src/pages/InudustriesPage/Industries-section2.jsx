import React from 'react';
import IndustryCard from '../../components/common/IndustryCard/IndustryCard';

const industriesData = [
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

const IndustriesSection2 = () => {
  return (
    <div className="container py-5" style={{
        paddingTop: '4rem',
        paddingBottom: '4rem'
      }}>
      <h2 className="text-center mb-5">Explore our views on today’s opportunities</h2>
      <div className="row g-4">
        {industriesData.map((item, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={index}>
            <IndustryCard text={item.text} icon={item.icon} link={item.link} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default IndustriesSection2;
