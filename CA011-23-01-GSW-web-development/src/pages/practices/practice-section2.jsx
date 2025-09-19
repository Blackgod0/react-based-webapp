import React from 'react';
import PracticeCard from '../../components/common/practice-card/practice-card';
import './styles/practice-section2.scss';
import pratice_data from './practice'; // Make sure this exports an array

const PracticeSection2 = ({ practiceSlug }) => {
  const filteredData = practiceSlug
    ? pratice_data.filter((section) => section.slug === practiceSlug)
    : pratice_data;

  // ❗ Debug log: Helps identify issues in development
  if (!Array.isArray(filteredData)) {
    console.error("Expected an array but got:", filteredData);
    return <p className="text-danger">Invalid data format</p>;
  }

  if (practiceSlug && filteredData.length === 0) {
    return (
      <div className="text-center py-5">
        <h4 className="text-danger">Practice not found</h4>
        <p className="text-muted">The practice you're looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="practice-section2">
      {filteredData.map((section, index) => (
        <div key={index} className="practice-section2__block">
          <div className="practice-section2__header">
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </div>

          <div className="practice-section2__cards">
            {(section.subServices || []).map((sub, subIndex) => (
              <PracticeCard
                key={subIndex}
                title={sub.title || sub.heading}
                description={sub.description || sub.text}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PracticeSection2;
