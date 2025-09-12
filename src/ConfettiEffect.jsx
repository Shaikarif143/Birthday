import React from 'react';
import './ConfettiEffect.css';

const colors = ['#FF69B4', '#FFD700', '#87CEEB', '#32CD32', '#FF6347', '#8A2BE2', '#fff', '#00CED1'];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

const ConfettiEffect = ({ show }) => {
  if (!show) return null;
  return (
    <div className="confetti-effect">
      {Array.from({ length: 40 }).map((_, i) => {
        const left = randomBetween(0, 100);
        const delay = randomBetween(0, 2.5);
        const color = colors[i % colors.length];
        const rotate = randomBetween(-45, 45);
        return (
          <div
            key={i}
            className="confetti"
            style={{ left: `${left}%`, background: color, animationDelay: `${delay}s`, transform: `rotate(${rotate}deg)` }}
          />
        );
      })}
    </div>
  );
};

export default ConfettiEffect;
