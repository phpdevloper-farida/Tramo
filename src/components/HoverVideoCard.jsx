import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, ArrowUpRight } from 'lucide-react';
import styles from './HoverVideoCard.module.css';

export default function HoverVideoCard({
  videoSrc,
  posterSrc,
  title,
  subtitle,
  category,
  duration,
  aspectRatio = '16/9',
  className = '',
  onClick
}) {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    };
    setIsTouchDevice(checkTouch());
  }, []);

  const handleMouseEnter = () => {
    if (isTouchDevice) return;
    setIsHovered(true);
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const promise = video.play();
      if (promise !== undefined) {
        promise
          .then(() => setIsPlaying(true))
          .catch(() => {
            video.muted = true;
            setIsMuted(true);
            video.play().then(() => setIsPlaying(true)).catch(() => {});
          });
      }
    }
  };

  const handleMouseLeave = () => {
    if (isTouchDevice) return;
    setIsHovered(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleTouchTap = (e) => {
    if (!isTouchDevice) return;
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
      setIsHovered(false);
    } else {
      video.play().then(() => {
        setIsPlaying(true);
        setIsHovered(true);
      }).catch(() => {});
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div
      className={`${styles.cardContainer} ${isHovered ? styles.cardHovered : ''} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={isTouchDevice ? handleTouchTap : onClick}
      style={{ aspectRatio }}
    >
      {/* Video Stream Element */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted={isMuted}
        playsInline
        loop
        preload="metadata"
        className={`${styles.videoElement} ${isPlaying ? styles.videoActive : ''}`}
      />

      {/* Poster Image Layer with Seamless Fade */}
      <img
        src={posterSrc}
        alt={title || 'Media preview'}
        className={`${styles.posterImage} ${isPlaying ? styles.posterHidden : ''}`}
        loading="lazy"
      />

      {/* Scrim Overlay Gradient */}
      <div className={styles.scrimOverlay} />

      {/* Top Header Badge Row */}
      <div className={styles.topRow}>
        {category && (
          <span className={styles.categoryBadge}>
            <Sparkles style={{ width: 11, height: 11, color: 'var(--brand-red)' }} />
            <span>{category}</span>
          </span>
        )}
        
        {duration && (
          <span className={styles.durationPill}>
            {duration}
          </span>
        )}
      </div>

      {/* Center Play Button Indicator (Touch & Hover State) */}
      <div className={`${styles.centerPlayIndicator} ${!isPlaying ? styles.centerPlayVisible : ''}`}>
        <div className={styles.playCircle}>
          <Play style={{ width: 18, height: 18, marginLeft: 2 }} />
        </div>
      </div>

      {/* Bottom Content & Meta Area */}
      <div className={styles.bottomMeta}>
        <div className={styles.metaTextGroup}>
          {title && <h4 className={styles.cardTitle}>{title}</h4>}
          {subtitle && <p className={styles.cardSubtitle}>{subtitle}</p>}
        </div>

        {/* Mute Toggle on Hover if playing */}
        {isPlaying && (
          <button
            type="button"
            onClick={toggleMute}
            className={styles.miniMuteBtn}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          >
            {isMuted ? <VolumeX style={{ width: 13, height: 13 }} /> : <Volume2 style={{ width: 13, height: 13 }} />}
          </button>
        )}
      </div>
    </div>
  );
}
