import { useEffect, useRef } from 'react';

const VIDEO_URL =
  '/assets/aistudio/Hailuo_Video_The_cute_handmade_felt_doll_sl_587714950865768457_73c5387d.mp4';
const SENSITIVITY = 0.8;
const MIN_SCRUB_TIME = 1.87;
const INITIAL_SCRUB_TIME = 3.75;

export function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(INITIAL_SCRUB_TIME);
  const lastSeekedTargetRef = useRef<number>(INITIAL_SCRUB_TIME);
  const isSeekingRef = useRef<boolean>(false);

  useEffect(() => {
    const scrubByClientX = (currentX: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = currentX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      if (delta === 0) return;

      const minTime = Math.min(MIN_SCRUB_TIME, video.duration);
      const maxTime = video.duration;
      const span = Math.max(0.01, maxTime - minTime);

      const offset = (delta / window.innerWidth) * SENSITIVITY * span;
      const clampedTarget = Math.min(
        maxTime,
        Math.max(minTime, targetTimeRef.current + offset)
      );
      targetTimeRef.current = clampedTarget;

      if (!isSeekingRef.current && video.readyState >= 1) {
        isSeekingRef.current = true;
        lastSeekedTargetRef.current = clampedTarget;
        video.currentTime = clampedTarget;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      scrubByClientX(event.clientX);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        prevXRef.current = event.touches[0].clientX;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        scrubByClientX(event.touches[0].clientX);
      }
    };

    const handleTouchEnd = () => {
      prevXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }
    const minTime = Math.min(MIN_SCRUB_TIME, video.duration);
    const initial = Math.min(video.duration, Math.max(minTime, INITIAL_SCRUB_TIME));
    targetTimeRef.current = initial;
    lastSeekedTargetRef.current = initial;
    isSeekingRef.current = true;
    video.currentTime = initial;
  };

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Math.abs(lastSeekedTargetRef.current - targetTimeRef.current) > 0.001) {
      lastSeekedTargetRef.current = targetTimeRef.current;
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={handleLoadedMetadata}
      onSeeked={handleSeeked}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full object-cover object-[70%_center] pointer-events-none"
    />
  );
}
