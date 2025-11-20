import React from 'react';
import ServicesSlider from './ServicesSlider';
import './Section.css';

const Services = () => {
  return (
    <div className="section services-section">
      <div className="section-content">
        <h2 className="section-title">SERVICES</h2>
        <p className="section-subtitle">サービス内容</p>
        <div className="services-slider-wrapper">
          <ServicesSlider />
        </div>
        <div className="back-hint">→ スワイプで戻る</div>
      </div>
    </div>
  );
};

export default Services;

