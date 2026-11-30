import { useState, useEffect } from 'react';
import type { CSSProperties } from 'react';

// Files must exist in /public with EXACTLY these names (Cloudflare is case-sensitive).
const slides = [
  { src: '/construction1.jpg', alt: 'Civil construction work' },
  { src: '/billboard.png', alt: 'Outdoor advertising billboard' },
  { src: '/eventManagement.png', alt: 'Event management' },
  { src: '/itHardware.png', alt: 'IT hardware supply' },
  { src: '/tourandTravel.png', alt: 'Tour and travel' },
  { src: '/tourAndTravel1.avif', alt: 'Tour and travel destination' },
];

const styles: Record<string, CSSProperties> = {
  // clips the ring on narrow screens so the page never scrolls sideways
  wrapper: {
    width: '100%',
    overflow: 'hidden',
  },
  scene: {
    width: '220px',
    height: '280px',
    margin: '80px auto',
    perspective: '1000px',
    position: 'relative',
    userSelect: 'none',
  },
  carousel: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    transformStyle: 'preserve-3d',
    transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
  },
  card: {
    position: 'absolute',
    width: '200px',
    height: '260px',
    left: '10px',
    top: '10px',
    borderRadius: '16px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'opacity 0.6s ease, box-shadow 0.6s ease',
    backgroundColor: '#111',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
};

const CircularImageCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // visitors who set "reduce motion" on their device get no auto-rotation
  const [reduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const totalImages = slides.length;
  const angleStep = 360 / totalImages;
  const radius = 260;
  const normalizedActive = ((activeIndex % totalImages) + totalImages) % totalImages;

  // Auto-play
  useEffect(() => {
    if (isPaused || reduceMotion) return;
    const interval = setInterval(() => setActiveIndex((prev) => prev + 1), 2500);
    return () => clearInterval(interval);
  }, [isPaused, reduceMotion]);

  // Rotate the short way round to the clicked card (no long spin backwards)
  const goTo = (index: number) => {
    let diff = index - normalizedActive;
    if (diff > totalImages / 2) diff -= totalImages;
    if (diff < -totalImages / 2) diff += totalImages;
    setActiveIndex((prev) => prev + diff);
  };

  return (
    <div style={styles.wrapper}>
      <div
        style={styles.scene}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          style={{
            ...styles.carousel,
            transform: `translateZ(-${radius}px) rotateY(${-activeIndex * angleStep}deg)`,
          }}
        >
          {slides.map((slide, index) => {
            const isFront = normalizedActive === index;
            return (
              <div
                key={slide.src}
                onClick={() => goTo(index)}
                style={{
                  ...styles.card,
                  transform: `rotateY(${index * angleStep}deg) translateZ(${radius}px)`,
                  opacity: isFront ? 1 : 0.65,
                  boxShadow: isFront
                    ? '0 20px 35px rgba(0, 0, 0, 0.4)'
                    : '0 8px 15px rgba(0, 0, 0, 0.2)',
                }}
              >
                <img src={slide.src} alt={slide.alt} style={styles.image} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CircularImageCarousel;