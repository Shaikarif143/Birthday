import React, { useState } from 'react';
import './Cake.css';

const Candle = ({ blown }) => (
  <div className={`candle ${blown ? 'blown' : ''}`}>
    {!blown && <div className="flame" />}
  </div>
);

const Cake = ({ candleCount = 5, onBlow }) => {
  const [blown, setBlown] = useState(false);
  const handleBlow = () => {
    setBlown(true);
    setTimeout(onBlow, 1200);
  };
  return (
    <div className="cake-container">
      <div className="cake">
        <div className="candles">
          {[...Array(candleCount)].map((_, i) => (
            <Candle key={i} blown={blown} />
          ))}
        </div>
      </div>
      {!blown && (
        <button className="blow-btn" onClick={handleBlow}>
          Blow Candles
        </button>
      )}
    </div>
  );
};

export default Cake;
