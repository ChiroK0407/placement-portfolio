'use client';
import '../styles/globals.css';
import AnimatedBackground from '../components/AnimatedBackground4';
import PlacementBackground from '../components/PlacementBackground';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isDeveloper = router.pathname === '/developer';
  const isPlacement = router.pathname === '/placement';

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {isDeveloper && (
        <>
          <AnimatedBackground />
          <div style={{
            position: 'fixed',
            top: 0, left: 0,
            width: '100vw', height: '100vh',
            background: 'rgba(0, 5, 15, 0.1)',
            zIndex: 1,
            pointerEvents: 'none',
          }} />
        </>
      )}
      {isPlacement && <PlacementBackground />}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Component {...pageProps} />
      </div>
    </div>
  );
}