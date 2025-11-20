import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './WorksSlider.css';

const WorksSlider = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const works = [
    {
      title: '横浜市の美容室',
      category: 'Web制作',
      description: 'ブランドイメージを表現したコーポレートサイト制作',
      achievements: [
        '予約数 150% 増加',
        '新規顧客獲得率 2倍',
        'SNS連携で来店促進',
        'レスポンシブ対応完備'
      ]
    },
    {
      title: '熊本のエステサロン',
      category: 'Web制作 / SNS運用',
      description: 'Webサイト制作とSNS運用の包括サポート',
      achievements: [
        'Web経由の予約 200% 増加',
        'Instagram フォロワー 3,000人達成',
        '月間PV数 10,000達成',
        '顧客満足度向上'
      ]
    },
    {
      title: 'スワイプLPのメリット',
      category: 'サービスの特徴',
      description: '従来のLPにはない、スワイプ型ならではの強み',
      achievements: [
        'ユーザーの注意を各セクションに集中させる',
        '離脱率を大幅に削減',
        'インタラクティブな体験で印象に残る',
        'モバイルファーストの最適化設計'
      ]
    }
  ];

  const totalPages = works.length;

  const handleSwipe = (deltaX) => {
    if (isTransitioning) return;

    const threshold = 50;
    if (Math.abs(deltaX) < threshold) return;

    if (deltaX > 0 && currentPage < totalPages - 1) {
      // 右スワイプ → 次のページ
      setDirection(-1);
      setCurrentPage(currentPage + 1);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    } else if (deltaX < 0 && currentPage > 0) {
      // 左スワイプ → 前のページ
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
    <div className="works-slider">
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
          <div className="work-page">
            <div className="work-number">0{currentPage + 1}</div>
            <div className="work-category">{works[currentPage].category}</div>
            <h3 className="work-page-title">{works[currentPage].title}</h3>
            <p className="work-page-description">{works[currentPage].description}</p>
            <ul className="work-page-achievements">
              {works[currentPage].achievements.map((achievement, idx) => (
                <li key={idx}>{achievement}</li>
              ))}
            </ul>
            {currentPage < totalPages - 1 && (
              <div className="swipe-hint-horizontal">→ スワイプで次へ →</div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default WorksSlider;

