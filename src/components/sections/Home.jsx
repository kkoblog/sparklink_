import React from 'react';
import './Section.css';

const Home = () => {
  return (
    <div className="section home-section">
      <div className="section-content">
        <div className="main-logo">
          <img src="/images/icons/sparklink_logo.png" alt="Spark Link" className="home-logo-image" />
        </div>
        <div className="main-catchcopy">
          <p className="catchcopy-line accent-line">火花のような</p>
          <p className="catchcopy-line">情熱をつなぐ</p>
          <p className="catchcopy-line">女性WEBプロジェクトチーム</p>
        </div>
        <div className="swipe-hints">
          <div className="swipe-hint hint-up">
            <div className="arrow">↑</div>
            <span>メンバー</span>
          </div>
          <div className="swipe-hint hint-right">
            <div className="arrow">→</div>
            <span>サービス</span>
          </div>
          <div className="swipe-hint hint-down">
            <div className="arrow">↓</div>
            <span>理念</span>
          </div>
          <div className="swipe-hint hint-left">
            <div className="arrow">←</div>
            <span>実績</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

