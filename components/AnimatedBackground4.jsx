'use client';
import { useEffect, useRef, useState } from 'react';

export default function AnimatedBackground() {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);

  const handleStart = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play();
    setStarted(true);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      // Stay on last frame — do nothing, video naturally pauses at end
    };

    video.addEventListener('ended', handleEnded);
    return () => video.removeEventListener('ended', handleEnded);
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <source src="/circuit-bg-1.mp4" type="video/mp4" />
      </video>

      {/* Click to start overlay — disappears after first click */}
      {!started && (
        <div
          onClick={handleStart}
          style={{
            position: 'fixed',
            top: 0, left: 0,
            width: '100vw', height: '100vh',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0, 5, 15, 0.45)',
            cursor: 'pointer',
          }}
        >
          <div style={{
            border: '2px solid #00ff88',
            borderRadius: '50%',
            width: '80px',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)',
          }}>
            {/* Play triangle */}
            <div style={{
              width: 0,
              height: 0,
              borderTop: '15px solid transparent',
              borderBottom: '15px solid transparent',
              borderLeft: '25px solid #00ff88',
              marginLeft: '6px',
            }} />
          </div>
          <p style={{
            fontFamily: "'Orbitron', sans-serif",
            color: '#00ff88',
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            textShadow: '0 0 10px rgba(0, 255, 136, 0.6)',
          }}>
            CLICK TO ENTER A WORLD OF POSSIBILITIES
          </p>
        </div>
      )}
    </>
  );
}