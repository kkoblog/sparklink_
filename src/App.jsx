import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Home from './components/sections/Home';
import Members from './components/sections/Members';
import Services from './components/sections/Services';
import Philosophy from './components/sections/Philosophy';
import Works from './components/sections/Works';
import './App.css';

const sections = {
  home: { component: Home, x: 0, y: 0 },
  members: { component: Members, x: 0, y: -1 },
  services: { component: Services, x: 1, y: 0 },
  philosophy: { component: Philosophy, x: 0, y: 1 },
  works: { component: Works, x: -1, y: 0 },
};

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSwipe = (deltaX, deltaY) => {
    if (isTransitioning) return;

    const threshold = 50;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (absX < threshold && absY < threshold) return;

    let newSection = currentSection;
    let newDirection = { x: 0, y: 0 };

    if (absY > absX) {
      // 垂直スワイプ
      if (deltaY > 0 && currentSection === 'home') {
        // 下スワイプ（矢印↑の逆） → メンバー
        newSection = 'members';
        newDirection = { x: 0, y: 1 };
      } else if (deltaY < 0 && currentSection === 'members') {
        // 上スワイプ → ホーム
        newSection = 'home';
        newDirection = { x: 0, y: -1 };
      } else if (deltaY < 0 && currentSection === 'home') {
        // 上スワイプ（矢印↓の逆） → 理念
        newSection = 'philosophy';
        newDirection = { x: 0, y: -1 };
      } else if (deltaY > 0 && currentSection === 'philosophy') {
        // 下スワイプ → ホーム
        newSection = 'home';
        newDirection = { x: 0, y: 1 };
      }
    } else {
      // 水平スワイプ
      if (deltaX > 0 && currentSection === 'home') {
        // 右スワイプ（矢印←の逆） → 実績
        newSection = 'works';
        newDirection = { x: 1, y: 0 };
      } else if (deltaX < 0 && currentSection === 'works') {
        // 左スワイプ → ホーム
        newSection = 'home';
        newDirection = { x: -1, y: 0 };
      } else if (deltaX < 0 && currentSection === 'home') {
        // 左スワイプ（矢印→の逆） → サービス
        newSection = 'services';
        newDirection = { x: -1, y: 0 };
      } else if (deltaX > 0 && currentSection === 'services') {
        // 右スワイプ → ホーム
        newSection = 'home';
        newDirection = { x: 1, y: 0 };
      }
    }

    if (newSection !== currentSection) {
      setIsTransitioning(true);
      setDirection(newDirection);
      setCurrentSection(newSection);
      setTimeout(() => setIsTransitioning(false), 600);
    }
  };

  const handleDragEnd = (event, info) => {
    handleSwipe(info.offset.x, info.offset.y);
  };

  const CurrentComponent = sections[currentSection].component;

  const variants = {
    enter: (direction) => ({
      x: direction.x * 1000,
      y: direction.y * 1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: -direction.x * 1000,
      y: -direction.y * 1000,
      opacity: 0,
    }),
  };

  return (
    <div className="app">
      <Header />
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSection}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            y: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="page-container"
        >
          <CurrentComponent />
        </motion.div>
      </AnimatePresence>
      {currentSection !== 'home' && (
        <button 
          className="back-to-home-btn" 
          onClick={() => {
            setDirection({ x: 0, y: 0 });
            setCurrentSection('home');
          }}
        >
          トップに戻る
        </button>
      )}
    </div>
  );
}

export default App;

