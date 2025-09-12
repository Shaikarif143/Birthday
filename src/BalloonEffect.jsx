import React from 'react';
import './BalloonEffect.css';

const colors = ['#FF69B4', '#FFD700', '#87CEEB', '#32CD32', '#FF6347', '#8A2BE2'];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

const BalloonEffect = ({ show }) => {
  if (!show) return null;
  return (
    <div className="balloon-effect">
      {Array.from({ length: 20 }).map((_, i) => {
        const left = randomBetween(5, 95);
        const delay = randomBetween(0, 2);
        const color = colors[i % colors.length];
        return (
          <div
            key={i}
            className="balloon"
            style={{ left: `${left}%`, background: color, animationDelay: `${delay}s` }}
          />
        );
      })}
    </div>
  );
};

export default BalloonEffect;
