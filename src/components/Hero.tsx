import React, { useEffect, useState } from 'react';
import portadaImg from './../assets/b1.png';

import ban1 from './../assets/b1.png';

import logoUMImg from '../assets/rys.png';
import ourImg from '../assets/our.png';

const Hero: React.FC = () => {

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [portadaImg, ban1];



  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="hero" style={{
      height: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      backgroundImage: `url(${images[currentImageIndex]})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      transition: 'background-image 1s ease-in-out',
      textAlign: 'center'
    }}>

      <div className="overlay" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(42, 42, 42, 0.3)'
      }}></div>

      <img
        src={ourImg}
        alt="Wedding Symbol"
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '200px',
          height: 'auto',
          zIndex: 10,
          opacity: 0.9
        }}
      />

      <img
        src={logoUMImg}
        alt="Wedding Symbol"
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '200px',
          height: 'auto',
          zIndex: 10,
          opacity: 0.9
        }}
      />



    </section>
  );
};

export default Hero;
