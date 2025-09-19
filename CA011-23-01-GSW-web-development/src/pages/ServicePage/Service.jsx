import React from 'react';
import { useParams } from 'react-router-dom';
import serviceData from './Servicejs';
import ServiceSection1 from './Service-section1';
import ServicePage from './ServiceSection';
import ServicesSection4 from './serviceSection4';
import Footer from '../../components/specific/Footer/Footer';
import HomeSection8 from '../home/home-section8';
const Service = () => {
  const { slug } = useParams();
  const service = serviceData.find((item) => item.slug === slug);

  if (!service) return <p className="text-center py-5">Service not found</p>;

  return (
    <div>
      <ServiceSection1 service={service}  />
      <ServicePage service={service} />
      <ServicesSection4/>
      <HomeSection8/>
      <Footer/>
    </div>
  );
};

export default Service;
