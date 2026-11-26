import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import styles from './VideoPlayer.module.css';

export default function VideoPlayer({
  src,
  poster,
  title,
  subtitle,
  autoPlay = true,
  loop = true,
  muted = true,
  className = '',
  aspectRatio = '16/9',
  overlayContent
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(muted);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isVisibleRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    video.muted = isMuted;

    // Viewport-aware Intersection Observer for hardware-efficient playback
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisibleRef.current = true;
            if (autoPlay) {
              video.muted = true;
              setIsMuted(true);
              const playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise
                  .then(() => setIsPlaying(true))
                  .catch(() => setIsPlaying(false));
              }
            }
          } else {
            isVisibleRef.current = false;
            video.pause();
            setIsPlaying(false);
            if (rafRef.current) {
              cancelAnimationFrame(rafRef.current);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(container);

    // Continuous loop restart guarantee
    const handleEnded = () => {
      if (loop && isVisibleRef.current) {
        video.currentTime = 0;
        video.play().catch(() => {});
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
      }
    };

    video.addEventListener('ended', handleEnded);

    return () => {
      observer.disconnect();
      video.removeEventListener('ended', handleEnded);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [autoPlay, loop]);

  // Throttled timeupdate: only update progress state when user is hovering controls
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (!isHovered && isPlaying) return; // Skip 60Hz React re-renders during active scroll
      if (video.duration) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          setProgress((video.currentTime / video.duration) * 100);
        });
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [isHovered, isPlaying]);

  const togglePlay = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const handleFullscreen = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    }
  }, []);

  const handleSeek = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = Math.max(0, Math.min(1, clickX / rect.width));
    video.currentTime = newPercent * video.duration;
    setProgress(newPercent * 100);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`${styles.playerContainer} ${className}`}
      style={{ aspectRatio }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop={loop}
        muted={isMuted}
        playsInline
        preload="metadata"
        className={styles.videoElement}
      />

      {/* Subtle bottom gradient scrim */}
      <div className={styles.videoScrim} />

      {/* Optional Top Title */}
      {title && (
        <div className={styles.topOverlay}>
          <span className={styles.overlayTitle}>{title}</span>
        </div>
      )}

      {/* Center Play Button ONLY shown when paused */}
      {!isPlaying && (
        <div className={styles.centerPlayWrapper}>
          <button 
            type="button"
            className={styles.centerPlayBtn}
            onClick={togglePlay}
            aria-label="Play video"
          >
            <Play style={{ width: 22, height: 22, marginLeft: 2 }} />
          </button>
        </div>
      )}

      {/* Optional Custom Content Overlay */}
      {overlayContent && (
        <div className={styles.customOverlay}>
          {overlayContent}
        </div>
      )}

      {/* Bottom Minimalist Control Bar (Visible on Hover or Pause) */}
      <div className={`${styles.bottomControls} ${isHovered || !isPlaying ? styles.bottomControlsVisible : ''}`}>
        <div className={styles.progressBarWrapper} onClick={handleSeek}>
          <div className={styles.progressBarBg}>
            <div className={styles.progressBarFill} style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className={styles.controlRow}>
          <div className={styles.controlLeft}>
            <button 
              type="button" 
              className={styles.controlBtn} 
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause style={{ width: 14, height: 14 }} /> : <Play style={{ width: 14, height: 14 }} />}
            </button>

            <button 
              type="button" 
              className={styles.controlBtn} 
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX style={{ width: 14, height: 14 }} /> : <Volume2 style={{ width: 14, height: 14 }} />}
            </button>

            {subtitle && (
              <span className={styles.controlSubtitle}>{subtitle}</span>
            )}
          </div>

          <div className={styles.controlRight}>
            <button 
              type="button" 
              className={styles.controlBtn} 
              onClick={handleFullscreen}
              aria-label="Fullscreen"
            >
              <Maximize2 style={{ width: 14, height: 14 }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
