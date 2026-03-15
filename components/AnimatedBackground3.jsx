export default function AnimatedBackground() {
  return (
    <video
      autoPlay
      loop
      muted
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
      <source src="/circuit-bg.mp4" type="video/mp4" />
    </video>
  );
}