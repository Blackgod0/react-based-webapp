import React from "react";
import { useParams } from "react-router-dom";
import PracticeSection1 from "./practice-section1";
import PracticeSection2 from "./practice-section2";
import Footer from "../../components/specific/Footer/Footer";
import pratice_data from "./practice";
import HomeSection8 from "../home/home-section8";

const Practice = () => {
  const { slug } = useParams();
  const practiceExists = pratice_data.find((p) => p.slug === slug);

  if (!practiceExists) {
    return (
      <div className="text-center py-5">
        <h4 className="text-danger">Practice not found</h4>
        <p className="text-muted">Please check the URL or go back to the practices page.</p>
      </div>
    );
  }

  return (
    <>
      <PracticeSection1/>
      <PracticeSection2 practiceSlug={slug} />
      <HomeSection8/>
      <Footer />
    </>
  );
};

export default Practice;
