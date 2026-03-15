'use client';
import { useEffect, useRef } from 'react';

export default function PlacementBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log('Video error:', err));
    }
  }, []);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw', height: '100vh',
        objectFit: 'cover',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.5,
      }}
    >
      <source src="/placement-bg.mp4" type="video/mp4" />
    </video>
  );
}