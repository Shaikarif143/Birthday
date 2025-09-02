import React from 'react';
import './Slideshow.css';

const Slideshow = ({ images }) => {
  const [current, setCurrent] = React.useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [images.length]);
  return (
    <div className="slideshow">
      <img src={images[current]} alt="slide" className="slide-image" />
    </div>
  );
};

export default Slideshow;
