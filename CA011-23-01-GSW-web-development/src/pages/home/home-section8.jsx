import React, { useState } from "react";
import './home-styles/home-section8.scss';

const faqs = [
  {
    question: "Why should I partner with Glisten Infotech?",
    answer: `Because Glisten Infotech brings cutting-edge expertise in ERP, cloud computing, and automation, delivering scalable and future-ready solutions tailored to your business needs. Our experienced team ensures seamless digital transformation, optimizing operations across multiple industries.

Explore our success stories to see how our long-term partnerships have helped businesses worldwide enhance efficiency and drive innovation.

Visit our About Us page to learn more about our vision, values, and commitment to excellence. Also, check out client testimonials and industry recognitions that showcase our impact in delivering high-performance technology solutions.

Want to discuss your business needs? Schedule a free consultation to see how we can collaborate.`
  },
  {
    question: "Do you offer tailored ERP and automation solutions for my business?",
    answer: `Yes, we specialize in custom ERP and automation systems built around your unique business processes and goals.`
  },
  {
    question: "What makes your approach to digital transformation unique?",
    answer: `Our approach is rooted in deep industry knowledge, modern cloud-first architecture, and long-term scalability.`
  },
  {
    question: "How do you ensure seamless integration of cloud computing into existing systems?",
    answer: `We assess current infrastructure, use APIs and middleware, and follow best practices for security and scalability.`
  }
];

const HomeSection8 = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="home-section8">
      <div className="faq-left">
        <h2>People asked</h2>
      </div>
      <div className="faq-right">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <div
              className={`faq-question ${index === activeIndex ? 'active' : ''}`}
              onClick={() => toggle(index)}
            >
              <span>{faq.question}</span>
              <span className="plus-icon">{index === activeIndex ? '-' : '+'}</span>
            </div>
            {index === activeIndex && (
              <div className="faq-answer">
                {faq.answer.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
            <div className="divider" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeSection8;
