import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ServicesSlider.css';

const ServicesSlider = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const services = [
    {
      title: 'Webページ',
      description: '企業サイトやLPなど、目的に合わせたWebページを制作',
      features: ['コーポレートサイト', 'ランディングページ', 'ECサイト', 'レスポンシブ対応']
    },
    {
      title: 'バナー作成・ロゴ作成',
      description: 'ブランドイメージを表現するデザイン制作',
      features: ['ロゴデザイン', '広告バナー', 'SNS投稿画像', 'ブランディング']
    },
    {
      title: 'SNS運用代行',
      description: 'SNSアカウントの運用を包括的にサポート',
      features: ['投稿企画・制作', 'コメント対応', '効果分析', '戦略立案']
    },
    {
      title: 'ライティング代行',
      description: 'Webコンテンツの企画から執筆まで',
      features: ['記事執筆', 'SEO対策', 'コピーライティング', 'コンテンツ企画']
    }
  ];

  const totalPages = services.length;

  const handleSwipe = (deltaX) => {
    if (isTransitioning) return;

    const threshold = 50;
    if (Math.abs(deltaX) < threshold) return;

    if (deltaX < 0 && currentPage < totalPages - 1) {
      // 左スワイプ → 次のページ
      setDirection(-1);
      setCurrentPage(currentPage + 1);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    } else if (deltaX > 0 && currentPage > 0) {
      // 右スワイプ → 前のページ
      setDirection(1);
      setCurrentPage(currentPage - 1);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const handleDragEnd = (event, info) => {
    handleSwipe(info.offset.x);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="services-slider">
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
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="slider-content"
        >
          <div className="service-page">
            <div className="service-number">0{currentPage + 1}</div>
            <h3 className="service-page-title">{services[currentPage].title}</h3>
            <p className="service-page-description">{services[currentPage].description}</p>
            <ul className="service-page-features">
              {services[currentPage].features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            {currentPage < totalPages - 1 && (
              <div className="swipe-hint-horizontal">← スワイプで次へ ←</div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ServicesSlider;

