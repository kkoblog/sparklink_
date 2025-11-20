import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './MembersSlider.css';

const MembersSlider = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // メンバー動画/画像情報
  const videos = [
    { 
      id: 1, 
      question: 'Q.チーム発足のきっかけは？',
      videoUrl: '/videos/yurika.mp4',
      imageUrl: '',
      isVideo: true,
      name: '関根友梨香',
      title: 'Spark Link代表 | Azur online',
      description: '',
      specialty: 'WEB/SNSマーケティング',
      skills: ['HP制作(WordPress)']
    },
    { 
      id: 2, 
      question: '',
      videoUrl: '',
      imageUrl: '/images/members/かとれな.jpg',
      isVideo: false,
      name: '嘉藤玲奈',
      title: 'Spark Link副代表 | Charm Roots Publishing',
      description: '元美容師。プログラミングを学びWEBアプリ開発、コーディングを中心に活動',
      specialty: '専門分野',
      skills: ['コーディング、システム構築', 'AI画像クリエイター', 'WEBデザイン']
    },
    { 
      id: 3, 
      question: '',
      videoUrl: '/videos/mutumi.mp4',
      imageUrl: '',
      isVideo: true,
      name: 'ダン睦',
      title: 'ダンダンダンデザイン',
      description: 'ウェディング業界、歯科衛生士を経験後、国際結婚。マレーシアでWEBデザイン業を開業',
      specialty: '専門分野',
      skills: ['WEBデザイン', 'ロゴ製作、バナー製作、画像製作', '（Photo shop使用）']
    },
    { 
      id: 4, 
      question: '',
      videoUrl: '',
      imageUrl: '/images/members/yuka.jpg',
      isVideo: false,
      name: '島貫友香',
      title: 'Core',
      description: '現役美容師。美容院のホットペッパー等のブログ執筆',
      specialty: '専門分野',
      skills: ['WEBライティング', 'LP制作(WordPress)', '動画編集、SNS構築']
    },
  ];

  const members = [
    {
      name: '関根友梨香',
      role: 'Spark Link代表',
      description: 'WEB/SNSマーケティング、HP制作'
    },
    {
      name: '嘉藤玲奈',
      role: 'Spark Link副代表',
      description: 'コーディング、システム構築、WEBデザイン'
    },
    {
      name: 'ダン睦',
      role: 'ダンダンダンデザイン',
      description: 'WEBデザイン、ロゴ・バナー・画像製作'
    },
    {
      name: '島貫友香',
      role: 'Core',
      description: 'WEBライティング、LP制作、動画編集'
    }
  ];

  const totalPages = videos.length + 1; // 動画4つ + メンバー一覧1つ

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

  const renderPage = () => {
    if (currentPage < videos.length) {
      // 動画/画像ページ
      const member = videos[currentPage];
      return (
        <div className="video-page">
          {member.question && (
            <div className="video-question">{member.question}</div>
          )}
          <div className="video-container">
            {member.isVideo && member.videoUrl ? (
              <video
                className={`member-video ${currentPage === 1 ? 'position-top' : ''} ${currentPage === 2 ? 'position-top-offset' : ''}`}
                controls
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={member.videoUrl} type="video/mp4" />
                お使いのブラウザは動画タグをサポートしていません。
              </video>
            ) : member.imageUrl ? (
              <img 
                src={member.imageUrl} 
                alt={member.name} 
                className={`member-image ${currentPage === 1 || currentPage === 3 ? 'position-top' : ''} ${currentPage === 2 ? 'position-top-offset' : ''}`}
              />
            ) : (
              <div className="video-placeholder">
                <div className="placeholder-icon">📷</div>
                <p>画像 {currentPage + 1}</p>
                <p className="placeholder-text">ここに画像を配置してください</p>
              </div>
            )}
          </div>
          <div className="member-info-box">
            <h4 className="member-info-name">{member.name}</h4>
            <p className="member-info-title">{member.title}</p>
            {member.description && (
              <p className="member-info-description">{member.description}</p>
            )}
            <div className="member-info-specialty">
              <span className="specialty-label">{member.specialty}</span>
              {member.skills.length > 0 && (
                <ul className="specialty-skills">
                  {member.skills.map((skill, idx) => (
                    <li key={idx}>{skill}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          {currentPage < totalPages - 1 && (
            <div className="swipe-hint-horizontal">↓ スワイプで次へ ↓</div>
          )}
        </div>
      );
    } else {
      // メンバー一覧ページ
      return (
        <div className="members-list-page">
          <h3 className="members-list-title">チームメンバー</h3>
          <div className="members-grid">
            {members.map((member, index) => (
              <div key={index} className="member-card">
                <div className="member-icon">{member.name.charAt(0)}</div>
                <div className="member-info">
                  <h4 className="member-name">{member.name}</h4>
                  <p className="member-role">{member.role}</p>
                  <p className="member-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="members-slider">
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
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default MembersSlider;

