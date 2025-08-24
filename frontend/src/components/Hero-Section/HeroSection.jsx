import React from "react";
import "./HeroSection.css";
const HeroSection = () => {
  return (
    <div className="hero-sec">
      <div className="hero-top">
        <h1 className="hero-head">
          Learn Quran Online – Tajweed, Hifz, and Tafseer with Expert Teachers.
          Start Your Free Trial Today!
        </h1>
        <button className="enroll-btn">Enroll Now</button>
      </div>
      <div className="border"></div>
      <div className="choose">
        <h1 className="choose-head">Why Choose Us?</h1>
        <ul className="choose-list">
          <li>Experienced Teachers </li>
          <li>Flexible Timings </li>
          <li>Small Group & 1-on-1 Options</li>
          <li>Safe & Child-Friendly Platform</li>
        </ul>
        <div className="choose-btn">
          <button>Courses Overview</button>
          <button>Testimonials</button>
          <button>Contact Info</button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
