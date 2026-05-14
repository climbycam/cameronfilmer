import React, { useEffect, useRef, useState } from 'react';

const IMAGES = [
  "/images/6613fece3_river-trees.jpg",
  "/images/fd1926df8_photo-1511497584788-876760111969.jpg",
  "/images/d8942cc24_river-nature.jpg",
];

export const Component = () => {
  const [currentImg, setCurrentImg] = useState(0);
  const [nextImg, setNextImg] = useState(1);
  const [fading, setFading] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrentImg(prev => {
          const next = (prev + 1) % IMAGES.length;
          setNextImg((next + 1) % IMAGES.length);
          return next;
        });
        setFading(false);
      }, 1800);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#0a0a0b' }}>

      {/* Base image — always visible */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${IMAGES[currentImg]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.35) saturate(0.8)',
          transition: 'none',
        }}
      />

      {/* Next image — fades in on top */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${IMAGES[nextImg]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.35) saturate(0.8)',
          opacity: fading ? 1 : 0,
          transition: fading ? 'opacity 1.8s ease-in-out' : 'none',
        }}
      />

      {/* Dark vignette overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.65) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Top fade to match dark bg above */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '180px',
        background: 'linear-gradient(to bottom, #0a0a0b 0%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 2,
      }} />

      {/* Bottom fade to match dark bg below */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '180px',
        background: 'linear-gradient(to top, #0a0a0b 0%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 2,
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'flex-start', padding: '0 10vw',
        zIndex: 3, pointerEvents: 'none',
      }}>
        <p style={{
          color: 'rgba(240,236,230,0.5)', fontSize: '0.7rem', letterSpacing: '0.3em',
          textTransform: 'uppercase', marginBottom: '1.5rem', margin: '0 0 1.5rem 0',
        }}>
          The world is out there
        </p>
        <h2 style={{
          fontSize: 'clamp(2.5rem, 7vw, 6rem)', fontWeight: 800,
          color: '#f0ece6', letterSpacing: '-0.02em', lineHeight: 1.05,
          margin: 0, textShadow: '0 2px 40px rgba(0,0,0,0.8)',
        }}>
          Beyond the<br />
          <span style={{ color: 'rgba(240,236,230,0.6)' }}>screen</span>
        </h2>
        <p style={{
          marginTop: '1.5rem', color: 'rgba(240,236,230,0.55)',
          fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)', lineHeight: 1.8,
          maxWidth: '480px',
        }}>
          Rivers, ridgelines, and raw terrain —<br />
          this is where the real adventure lives.
        </p>
      </div>

      {/* Dot indicators */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '10vw',
        display: 'flex', gap: '8px', zIndex: 4,
      }}>
        {IMAGES.map((_, i) => (
          <div key={i} style={{
            width: i === currentImg ? '24px' : '6px',
            height: '6px',
            borderRadius: '3px',
            background: i === currentImg ? 'rgba(240,236,230,0.8)' : 'rgba(240,236,230,0.3)',
            transition: 'all 0.4s ease',
          }} />
        ))}
      </div>
    </div>
  );
};

export default Component;