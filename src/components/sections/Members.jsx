import React from 'react';
import MembersSlider from './MembersSlider';
import './Section.css';

const Members = () => {
  return (
    <div className="section members-section">
      <div className="section-content">
        <h2 className="section-title">MEMBERS</h2>
        <p className="section-subtitle">メンバー紹介</p>
        <div className="members-slider-wrapper">
          <MembersSlider />
        </div>
        <div className="back-hint">↑ スワイプで戻る</div>
      </div>
    </div>
  );
};

export default Members;

