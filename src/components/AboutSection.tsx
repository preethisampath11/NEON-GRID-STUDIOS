import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutSection = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const progressRef = useRef(null);

  const leftInView = useInView(leftRef, { once: true, margin: '-80px' });
  const rightInView = useInView(rightRef, { once: true, margin: '-80px' });
  const progressInView = useInView(progressRef, { once: true, margin: '-80px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <section
      id="studio"
      style={{
        background: '#050508',
        padding: '9rem 1.5rem 11rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background image with overlays */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <img
          src="/about.png"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            opacity: 0.35,
            pointerEvents: 'none',
          }}
          alt="About background"
        />
        {/* Dark overlay wash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.45)',
          }}
        />
        {/* Top/bottom fade */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, black 0%, transparent 22%, transparent 78%, black 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: '68rem',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '5rem',
          zIndex: 2,
          position: 'relative',
        }}
      >
        {/* LEFT COLUMN */}
        <motion.div
          ref={leftRef}
          initial="hidden"
          animate={leftInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {/* Badge */}
          <motion.div className="section-badge" variants={itemVariants}>
            // ABOUT THE STUDIO
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              lineHeight: 0.88,
              letterSpacing: '0.04em',
              margin: '1.5rem 0 1.5rem 0',
            }}
          >
            <div style={{ color: 'white' }}>BORN IN THE</div>
            <div className="neon-pink-text">NEON DARK</div>
          </motion.h2>

          {/* Paragraphs */}
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: '1rem',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.60)',
              lineHeight: 1.8,
              maxWidth: '420px',
              marginBottom: '1rem',
            }}
          >
            Neon Grid Studios is an independent game studio obsessed with atmosphere, narrative,
            and worlds that feel genuinely alive. We don't make games — we build places you don't
            want to leave.
          </motion.p>

          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: '1rem',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.60)',
              lineHeight: 1.8,
              maxWidth: '420px',
              marginBottom: '2rem',
            }}
          >
            Founded by a small team of developers, artists, and storytellers who were tired of
            playing it safe.
          </motion.p>

          {/* Stat Cards */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div
              className="studio-card"
              style={{
                borderRadius: '1rem',
                padding: '1.25rem',
                flex: 1,
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '3.5rem',
                  color: 'var(--neon-cyan)',
                }}
              >
                06
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.45)',
                  marginTop: '0.5rem',
                }}
              >
                GAMES SHIPPED
              </div>
            </div>

            <div
              className="studio-card"
              style={{
                borderRadius: '1rem',
                padding: '1.25rem',
                flex: 1,
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '3.5rem',
                  color: 'var(--neon-pink)',
                }}
              >
                48K
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.45)',
                  marginTop: '0.5rem',
                }}
              >
                PLAYERS WORLDWIDE
              </div>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.10), transparent)',
              margin: '2rem 0',
            }}
          />

          {/* Tech Stack */}
          <motion.div variants={itemVariants}>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                color: 'rgba(255,255,255,0.30)',
                marginBottom: '0.75rem',
                textTransform: 'uppercase',
              }}
            >
              BUILT WITH
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Unreal Engine', 'Unity', 'Rust', 'GLSL', 'Blender', 'Figma'].map((tech) => (
                <div
                  key={tech}
                  style={{
                    borderRadius: '9999px',
                    padding: '0.25rem 0.75rem',
                    fontSize: '0.75rem',
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.55)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          ref={rightRef}
          initial="hidden"
          animate={rightInView ? 'visible' : 'hidden'}
          variants={rightVariants}
        >
          <div
            className="studio-card"
            style={{
              borderRadius: '1.5rem',
              padding: '2rem',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--neon-amber)',
                padding: '0.3rem 1rem',
                borderRadius: '9999px',
                border: '1px solid rgba(255,184,0,0.30)',
                background: 'rgba(255,184,0,0.08)',
                width: 'fit-content',
              }}
            >
              CURRENT PROJECT
            </div>

            {/* Game Title */}
            <h3
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '2.8rem',
                color: 'white',
                marginTop: '1rem',
                marginBottom: '0.5rem',
                letterSpacing: '0.04em',
              }}
            >
              PROJECT VOID
            </h3>

            {/* Tagline */}
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              An open-world cyberpunk survival game set in a city that never sleeps.
            </p>

            {/* Progress Section */}
            <div style={{ marginTop: '1.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.5rem',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.45)',
                    letterSpacing: '0.1em',
                  }}
                >
                  DEVELOPMENT PROGRESS
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.70)',
                  }}
                >
                  67%
                </div>
              </div>

              {/* Progress Bar */}
              <div
                ref={progressRef}
                style={{
                  height: '4px',
                  borderRadius: '9999px',
                  background: 'rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: '0%' }}
                  animate={progressInView ? { width: '67%' } : { width: '0%' }}
                  transition={{ type: 'spring', stiffness: 60, damping: 20 }}
                  style={{
                    height: '100%',
                    borderRadius: '9999px',
                    background: 'linear-gradient(90deg, var(--neon-pink), var(--neon-cyan))',
                    boxShadow: '0 0 10px rgba(255,45,107,0.5)',
                  }}
                />
              </div>
            </div>

            {/* Features */}
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                '60km² open world map',
                'Dynamic weather and day/night cycle',
                'Full ray-traced lighting pipeline',
                'Multiplayer support for up to 32 players',
              ].map((feature) => (
                <div
                  key={feature}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                  }}
                >
                  <div
                    style={{
                      width: '1.5px',
                      height: '1.5px',
                      marginTop: '0.5rem',
                      borderRadius: '0.125rem',
                      background: 'var(--neon-cyan)',
                      flexShrink: 0,
                    }}
                  />
                  <div
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: '0.88rem',
                      fontWeight: 300,
                      color: 'rgba(255,255,255,0.55)',
                    }}
                  >
                    {feature}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Row */}
            <div
              style={{
                marginTop: '2rem',
                paddingTop: '2rem',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.45)',
                  textTransform: 'uppercase',
                }}
              >
                EST. RELEASE
              </div>
              <div
                className="neon-cyan-text"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '1.5rem',
                  letterSpacing: '0.04em',
                }}
              >
                Q3 2026
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
