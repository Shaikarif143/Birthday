import React, { useEffect } from 'react';
import './MusicPlayer.css';

const MusicPlayer = ({ src, play }) => {
  useEffect(() => {
    const audio = document.getElementById('birthday-audio');
    if (audio) {
      if (play) audio.play();
      else audio.pause();
    }
  }, [play]);
  return (
    <audio id="birthday-audio" src={src} loop />
  );
};

export default MusicPlayer;
