import React from 'react'; 
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import CardComponent from '../HomePage/CardComponent';
import './HomePage.scss';

const cardData = [
  {
    iconClass: 'bi-cloud', // Bootstrap icon class
    title: 'Cloud Computing',
    description: 'Scalable, secure, and efficient cloud solutions to streamline business operations.'
  },
  {
    iconClass: 'bi-graph-up',
    title: 'Financial Management',
    description: 'Smart financial solutions to optimize planning, budgeting, and decision-making.'
  },
  {
    iconClass: 'bi-pc-display-horizontal',
    title: 'ERP Solutions',
    description: 'End-to-end ERP implementation and support for seamless process automation.'
  },
  {
    iconClass: 'bi-shield-lock',
    title: 'Industrial Automation',
    description: 'Integrating cutting-edge automation with ERP for smarter, more efficient industries.'
  }
];

const HomePage = () => {
  return (
    <div className="container py-5">
      <div className="row">
        {cardData.map((card, index) => (
          <CardComponent
            key={index}
            iconClass={card.iconClass}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
