import React from 'react';
import styles from './Marquee.module.css';

interface MarqueeProps {
  items: React.ReactNode[];
  direction?: 'left' | 'right';
  speed?: 'slow' | 'normal' | 'fast';
}

export function Marquee({ items, direction = 'left', speed = 'normal' }: MarqueeProps) {
  // Duplicate the items array to ensure seamless infinite scroll
  const repeatedItems = [...items, ...items];

  const speedClass = styles[`speed-${speed}`];
  const directionClass = styles[`dir-${direction}`];

  return (
    <div className={styles.marqueeContainer}>
      <div className={`${styles.marqueeTrack} ${speedClass} ${directionClass}`}>
        {repeatedItems.map((item, index) => (
          <div key={index} className={styles.marqueeItem}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
