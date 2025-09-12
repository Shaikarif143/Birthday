
import { useState } from 'react';
import BalloonEffect from './BalloonEffect';
import ConfettiEffect from './ConfettiEffect';
import SparkleStarsEffect from './SparkleStarsEffect';
import Slideshow from './Slideshow';
import Cake from './Cake';
import SparkleText from './SparkleText';
import MusicPlayer from './MusicPlayer';
import './App.css';

const FRIEND_NAME = 'Shaik Arif';
const IMAGES = [
  './public/ar.jpg',
  './public/Pandu.jpg',
  './public/arf.jpg',
  './public/a.jpg'
];
const MUSIC_SRC = '/song/WhatsApp Audio 2025-09-01 at 17.01.38_d177690e.mp3'; // Royalty-free placeholder

function App() {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showText, setShowText] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);

  const handleBlow = () => {
    setCandlesBlown(true);
    setTimeout(() => {
      setShowText(true);
      setPlayMusic(true);
    }, 1200);
  };

  return (
    <div className="birthday-app">
      <h2 className="title">Birthday Wishes for {FRIEND_NAME}</h2>
      <Slideshow images={IMAGES} />
  <Cake candleCount={5} onBlow={handleBlow} />
  <BalloonEffect show={playMusic} />
  <ConfettiEffect show={playMusic} />
  <SparkleStarsEffect show={playMusic} />
  {showText && <SparkleText message={`“Happy Birthday yaar! 🎉 Tum hamesha khush raho aur life mein sab kuch amazing mile. Cheers to another awesome year of fun aur dosti!” `} />}
      <MusicPlayer src={MUSIC_SRC} play={playMusic} />
      {/* Confetti effect can be added here or inside SparkleText */}
    </div>
  );
}

export default App;
