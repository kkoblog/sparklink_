import React from 'react';
import PhilosophySlider from './PhilosophySlider';
import './Section.css';

const Philosophy = () => {
  return (
    <div className="section philosophy-section">
      <div className="section-content philosophy-full">
        <h2 className="section-title philosophy-title">PHILOSOPHY</h2>
        <p className="section-subtitle philosophy-subtitle">理念</p>
        <div className="philosophy-slider-wrapper">
          <PhilosophySlider />
        </div>
      </div>
    </div>
  );
};

export default Philosophy;

