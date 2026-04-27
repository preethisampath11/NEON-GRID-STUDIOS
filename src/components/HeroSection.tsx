import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, ArrowRight, Play } from 'lucide-react';
import RainCanvas from './RainCanvas';

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const contentY = useTransform(scrollY, [0, 300], [0, 50]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const badgeVariants = {
    initial: { y: 16, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { delay: 1.2, duration: 0.6 } },
  };

  const headlineVariants = {
    initial: { y: 24, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { delay: 1.4, duration: 0.6 } },
  };

  const subheadingVariants = {
    initial: { filter: 'blur(8px)', opacity: 0 },
    animate: { filter: 'blur(0px)', opacity: 1, transition: { delay: 1.7, duration: 0.6 } },
  };

  const ctaVariants = {
    initial: { y: 16, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { delay: 2, duration: 0.6 } },
  };

  const scrollIndicatorVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { delay: 2.4, duration: 0.5 } },
  };

  const chevronAnimationVariants = {
    initial: { y: 0 },
    animate: {
      y: [0, 8, 0],
      transition: { repeat: Infinity, duration: 2 },
    },
  };

  return (
    <section
      id="home"
      ref={containerRef}
      style={{
        height: '100vh',
        minHeight: '600px',
        background: '#050508',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* LAYER 0 — Background Image */}
      <img
        src="/hero page.png"
        className="hero-glow"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
          pointerEvents: 'none',
        }}
        alt="Hero background"
      />

      {/* LAYER 1 — Dark Overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        {/* Flat dark wash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.52)',
          }}
        />

        {/* Top vignette */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            background:
              'linear-gradient(to bottom, #050508 0%, rgba(5,5,8,0.5) 20%, transparent 45%)',
          }}
        />

        {/* Bottom fade */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '60%',
            background:
              'linear-gradient(to top, #050508 0%, rgba(5,5,8,0.8) 30%, transparent 60%)',
          }}
        />

        {/* Edge vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 35%, rgba(5,5,8,0.4) 65%, rgba(5,5,8,0.85) 100%)',
          }}
        />
      </div>

      {/* LAYER 2 — Animated Neon Orbs */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
        {/* Orb A — Pink */}
        <motion.div
          animate={{
            x: [0, 25, -15, 0],
            y: [0, -20, 15, 0],
            opacity: [0.7, 1, 0.75, 0.7],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-5%',
            right: '0%',
            width: '500px',
            height: '500px',
            background:
              'radial-gradient(circle, rgba(255,45,107,0.22) 0%, rgba(255,45,107,0.06) 45%, transparent 70%)',
            filter: 'blur(60px)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Orb B — Cyan */}
        <motion.div
          animate={{
            x: [0, 35, -20, 0],
            y: [0, 20, -15, 0],
            opacity: [0.5, 0.85, 0.55, 0.5],
          }}
          transition={{ duration: 14, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '25%',
            left: '-8%',
            width: '450px',
            height: '450px',
            background:
              'radial-gradient(circle, rgba(0,245,255,0.15) 0%, rgba(0,245,255,0.04) 50%, transparent 70%)',
            filter: 'blur(70px)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Orb C — Purple */}
        <motion.div
          animate={{
            x: [-20, 20, -10, 0],
            y: [0, -25, 10, 0],
            opacity: [0.4, 0.7, 0.45, 0.4],
          }}
          transition={{ duration: 16, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '-10%',
            left: '30%',
            width: '600px',
            height: '350px',
            background:
              'radial-gradient(circle, rgba(191,0,255,0.12) 0%, transparent 65%)',
            filter: 'blur(80px)',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* LAYER 3 — RainCanvas */}
      <RainCanvas />

      {/* LAYER 4 — Hero Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 10,
          paddingTop: '160px',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          textAlign: 'center',
          y: contentY,
          opacity: contentOpacity,
        }}
      >
        {/* Studio Badge */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={badgeVariants}
          className="section-badge"
          style={{
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '0.375rem',
              height: '0.375rem',
              borderRadius: '50%',
              backgroundColor: 'var(--neon-pink)',
              animation: 'pulse 1.2s ease-in-out infinite',
            }}
          />
          INDIE STUDIO EST. 2024
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={headlineVariants}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(4.5rem, 10vw, 8rem)',
            lineHeight: 0.88,
            letterSpacing: '0.04em',
            marginTop: '1.5rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ color: 'white' }}>WE BUILD</div>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div className="neon-pink-text">WORLDS</div>
            <div className="glitch-layer-1" aria-hidden="true">
              WORLDS
            </div>
            <div className="glitch-layer-2" aria-hidden="true">
              WORLDS
            </div>
          </div>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial="initial"
          animate="animate"
          variants={subheadingVariants}
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            fontWeight: 300,
            color: 'rgba(255,255,255,0.55)',
            maxWidth: '480px',
            margin: '0 auto 2rem',
          }}
        >
          Crafting cyberpunk universes where every pixel tells a story.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={ctaVariants}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '3rem',
          }}
        >
          <button
            className="neon-glass"
            style={{
              borderRadius: '9999px',
              padding: '0.75rem 2rem',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 600,
              fontSize: '0.9rem',
              letterSpacing: '0.1em',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 200ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow =
                '0 0 30px rgba(255,45,107,0.3), inset 0 1px 1px rgba(255,45,107,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow =
                '0 0 20px rgba(255,45,107,0.15), inset 0 1px 1px rgba(255,45,107,0.15)';
            }}
          >
            EXPLORE GAMES
            <ArrowRight size={16} />
          </button>

          <button
            className="liquid-glass"
            style={{
              borderRadius: '9999px',
              padding: '0.75rem 2rem',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.08em',
              color: 'rgba(255,255,255,0.7)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 200ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
            }}
          >
            WATCH TRAILER
            <Play size={16} />
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={scrollIndicatorVariants}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '0.6rem',
            letterSpacing: '0.25em',
            color: 'rgba(255,255,255,0.25)',
            textTransform: 'uppercase',
          }}
        >
          SCROLL
        </div>
        <motion.div
          initial="initial"
          animate="animate"
          variants={chevronAnimationVariants}
        >
          <ChevronDown size={20} color="rgba(255,255,255,0.3)" />
        </motion.div>
      </motion.div>

      {/* Bottom Section Fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '280px',
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(5,5,8,0.6) 45%, rgba(5,5,8,0.92) 78%, #050508 100%)',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      />
    </section>
  );
};

export default HeroSection;
