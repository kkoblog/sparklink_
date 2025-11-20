import React from 'react';
import WorksSlider from './WorksSlider';
import './Section.css';

const Works = () => {
  return (
    <div className="section works-section">
      <div className="section-content">
        <h2 className="section-title">WORKS</h2>
        <p className="section-subtitle">実績</p>
        <div className="works-slider-wrapper">
          <WorksSlider />
        </div>
        <div className="back-hint">← スワイプで戻る</div>
      </div>
    </div>
  );
};

export default Works;

