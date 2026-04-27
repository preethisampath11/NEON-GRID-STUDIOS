import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Gamepad2 } from 'lucide-react';

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 1000);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '1.25rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 2rem)',
        maxWidth: '60rem',
        zIndex: 50,
      }}
    >
      <motion.div
        initial={hasAnimated ? { y: 0 } : { y: -20, opacity: 0 }}
        animate={hasAnimated ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="liquid-glass"
        style={{
          borderRadius: '9999px',
          height: '3.5rem',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow:
            scrollY > 40
              ? '0 8px 32px rgba(0,0,0,0.6)'
              : '0 0 20px rgba(255,45,107,0.15), inset 0 1px 1px rgba(255,45,107,0.15)',
          transition: 'box-shadow 200ms ease',
        }}
      >
        {/* Left: Logo */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1.3rem',
                letterSpacing: '0.12em',
                color: 'white',
              }}
            >
              NEON GRID
            </div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.6rem',
                fontWeight: 500,
                letterSpacing: '0.3em',
                color: 'var(--neon-pink)',
                marginBottom: '4px',
              }}
            >
              STUDIOS
            </div>
          </div>
        </div>

        {/* Center: Nav Links */}
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            flexShrink: 0,
          }}
        >
          {['Games', 'Studio', 'Team', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item.toLowerCase())}
              style={{
                background: 'none',
                border: 'none',
                fontFamily: "'Barlow', sans-serif",
                fontSize: '0.82rem',
                color: 'rgba(255,255,255,0.65)',
                cursor: 'pointer',
                transition: 'color 200ms',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = 'white')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')
              }
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right: CTA Button */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button
            className="neon-glass"
            style={{
              borderRadius: '9999px',
              padding: '0.375rem 1.25rem',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 600,
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            PLAY NOW
            <Gamepad2 size={14} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Navbar;
