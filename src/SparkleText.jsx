import React from 'react';
import './SparkleText.css';


const SparkleText = ({ message }) => (
  <div className="sparkle-text">
    <span>{message}</span>
    <div className="confetti" />
  </div>
);

export default SparkleText;
