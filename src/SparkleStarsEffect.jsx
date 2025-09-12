import React from 'react';
import './SparkleStarsEffect.css';

const sparkleColors = ['#fff', '#FFD700', '#87CEEB', '#FF69B4', '#00FFFF', '#FFFAFA'];
const starColors = ['#FFD700', '#fff', '#FF69B4', '#8A2BE2'];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

const SparkleStarsEffect = ({ show }) => {
  if (!show) return null;
  return (
    <div className="sparkle-stars-effect">
      {/* Sparkles */}
      {Array.from({ length: 18 }).map((_, i) => {
        const left = randomBetween(5, 95);
        const top = randomBetween(10, 90);
        const delay = randomBetween(0, 2.5);
        const color = sparkleColors[i % sparkleColors.length];
        return (
          <div
            key={`sparkle-${i}`}
            className="sparkle"
            style={{ left: `${left}%`, top: `${top}%`, background: color, animationDelay: `${delay}s` }}
          />
        );
      })}
      {/* Stars */}
      {Array.from({ length: 12 }).map((_, i) => {
        const left = randomBetween(5, 95);
        const top = randomBetween(5, 95);
        const delay = randomBetween(0, 2.5);
        const color = starColors[i % starColors.length];
        return (
          <div
            key={`star-${i}`}
            className="star"
            style={{ left: `${left}%`, top: `${top}%`, color, animationDelay: `${delay}s` }}
          >★</div>
        );
      })}
    </div>
  );
};

export default SparkleStarsEffect;
