import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './PhilosophySlider.css';

const PhilosophySlider = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const contents = [
    {
      id: 1,
      type: 'video',
      videoUrl: '/videos/rinen.mp4',
      title: '理念'
    },
    {
      id: 2,
      type: 'text',
      title: '活動風景',
      description: 'チームでの活動の様子をご紹介します'
    },
    {
      id: 3,
      type: 'video',
      videoUrl: '/videos/zittai.mp4',
      title: '実際の様子'
    }
  ];

  const totalPages = contents.length;

  const handleSwipe = (deltaY) => {
    if (isTransitioning) return;

    const threshold = 50;
    if (Math.abs(deltaY) < threshold) return;

    if (deltaY > 0 && currentPage < totalPages - 1) {
      // 下スワイプ → 次のページ
      setDirection(-1);
      setCurrentPage(currentPage + 1);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    } else if (deltaY < 0 && currentPage > 0) {
      // 上スワイプ → 前のページ
      setDirection(1);
      setCurrentPage(currentPage - 1);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const handleDragEnd = (event, info) => {
    handleSwipe(info.offset.y);
  };

  const variants = {
    enter: (direction) => ({
      y: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      y: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="philosophy-slider">
      <div className="pagination-dots">
        {Array.from({ length: totalPages }).map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentPage ? 'active' : ''}`}
            onClick={() => {
              if (!isTransitioning) {
                setDirection(index > currentPage ? -1 : 1);
                setCurrentPage(index);
              }
            }}
          />
        ))}
      </div>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            y: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="slider-content"
        >
          {contents[currentPage].type === 'video' ? (
            <div className="philosophy-video-page">
              {contents[currentPage].videoUrl ? (
                <video
                  className="philosophy-video"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src={contents[currentPage].videoUrl} type="video/mp4" />
                  お使いのブラウザは動画タグをサポートしていません。
                </video>
              ) : (
                <div className="video-placeholder">
                  <div className="placeholder-icon">🎬</div>
                  <p>動画を配置してください</p>
                </div>
              )}
            </div>
          ) : (
            <div className="philosophy-text-page">
              <h3 className="philosophy-page-title">{contents[currentPage].title}</h3>
              <p className="philosophy-page-description">{contents[currentPage].description}</p>
            </div>
          )}

          {currentPage < totalPages - 1 && contents[currentPage].type !== 'video' && (
            <div className="swipe-hint-vertical">↓ スワイプで次へ ↓</div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PhilosophySlider;

