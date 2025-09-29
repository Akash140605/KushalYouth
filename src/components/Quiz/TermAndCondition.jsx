import React from "react";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const TermsAndConditions = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-8 md:p-12 bg-white shadow-2xl rounded-3xl mt-12">
        <h2 className="text-3xl font-extrabold text-center text-indigo-800 mb-6">
          Terms & Conditions
        </h2>

        <div className="text-gray-700 space-y-4 text-lg">
          <p>1. All information provided must be accurate and truthful.</p>
          <p>2. The quiz registration is non-transferable.</p>
          <p>3. Participants must adhere to the quiz timing and rules.</p>
          <p>4. Any form of malpractice will lead to disqualification.</p>
          <p>5. Personal data will only be used for quiz communication purposes.</p>
          <p>6. By registering, you agree to abide by the quiz rules.</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TermsAndConditions;
