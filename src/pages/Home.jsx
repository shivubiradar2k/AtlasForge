import React from "react";

import Hero from "../components/Hero";
import Company from "../components/Company";
import Services from "../components/Services";
import FAQ from "../components/FAQ";

const Home = () => {
  return (
    <>
      <Hero />
      <Company />
      <Services />
      <FAQ />
      {/* <Contact /> */}
    </>
  );
};

export default Home;
