import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const PageLoader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.8, duration: 0.8 }}
      onAnimationComplete={() => setIsVisible(false)}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#050508',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* NEON GRID Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '4rem',
          letterSpacing: '0.3em',
          color: 'white',
          marginBottom: '1.5rem',
        }}
      >
        NEON GRID
      </motion.div>

      {/* Progress Bar Container */}
      <div
        style={{
          width: '200px',
          height: '1px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          position: 'relative',
          marginBottom: '1rem',
          overflow: 'hidden',
        }}
      >
        {/* Animated Fill */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--neon-pink), var(--neon-cyan))',
            boxShadow: '0 0 8px rgba(255,45,107,0.8)',
            transformOrigin: 'left',
          }}
        />
      </div>

      {/* STUDIOS Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.7rem',
          fontWeight: 500,
          letterSpacing: '0.5em',
          color: 'rgba(255,255,255,0.4)',
        }}
      >
        STUDIOS
      </motion.div>
    </motion.div>
  );
};

export default PageLoader;
