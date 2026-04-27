import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Bookmark, ShoppingCart, Bell } from 'lucide-react';

const GamesSection = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  const games = [
    {
      number: '01',
      name: 'VOID PROTOCOL',
      tagline: 'An open-world cyberpunk survival RPG in a city that never forgives.',
      genre: 'OPEN WORLD RPG',
      genreStyle: 'cyan-glass',
      status: 'IN DEV',
      statusStyle: 'amber',
      platforms: ['PC', 'PS5', 'XBOX'],
      cta: 'WISHLIST',
      ctaIcon: Bookmark,
      gradient: 'linear-gradient(135deg, #1a0a2e, #2d1b4e, #0a1628)',
    },
    {
      number: '02',
      name: 'HOLLOW CITY',
      tagline: 'Survive the abandoned megacity. Something in the dark is watching.',
      genre: 'SURVIVAL HORROR',
      genreStyle: 'green',
      status: 'RELEASED',
      statusStyle: 'green',
      platforms: ['PC', 'PS5', 'XBOX'],
      cta: 'BUY NOW',
      ctaIcon: ShoppingCart,
      gradient: 'linear-gradient(135deg, #0a1a0a, #1a2d1a, #0a0a1a)',
    },
    {
      number: '03',
      name: 'GRID ZERO',
      tagline: 'Top-down tactical combat in a world of shifting geometry.',
      genre: 'TACTICAL SHOOTER',
      genreStyle: 'neon-glass',
      status: 'COMING SOON',
      statusStyle: 'default',
      platforms: ['PC', 'XBOX'],
      cta: 'NOTIFY ME',
      ctaIcon: Bell,
      gradient: 'linear-gradient(135deg, #1a0a0a, #2d1010, #1a0a28)',
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="games"
      style={{
        background: 'linear-gradient(to bottom, #050508 0%, #080810 50%, #050508 100%)',
        padding: '8rem 1.5rem 10rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background grid pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          opacity: 0.04,
          backgroundImage: `
            linear-gradient(rgba(0,245,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      {/* Distant glow orb */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '40%',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(191,0,255,0.07) 0%, transparent 70%)',
          filter: 'blur(120px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: '72rem',
          margin: '0 auto',
          zIndex: 2,
          position: 'relative',
        }}
      >
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          style={{
            textAlign: 'center',
            marginBottom: '4rem',
          }}
        >
          <motion.div className="section-badge" variants={headerVariants} style={{ justifyContent: 'center' }}>
            // GAMES
          </motion.div>

          <motion.h2
            variants={headerVariants}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3.5rem, 8vw, 6rem)',
              lineHeight: 0.88,
              letterSpacing: '0.04em',
              marginTop: '1.5rem',
              marginBottom: '1rem',
            }}
          >
            <span style={{ color: 'white' }}>OUR</span>
            <span className="neon-cyan-text" style={{ marginLeft: '0.5rem' }}>
              UNIVERSE
            </span>
          </motion.h2>

          <motion.p
            variants={headerVariants}
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: '1rem',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.50)',
              maxWidth: '480px',
              margin: '0 auto',
            }}
          >
            Three titles. Three worlds. One vision.
          </motion.p>
        </motion.div>

        {/* Games Grid */}
        <motion.div
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {games.map((game) => {
            const IconComponent = game.ctaIcon;

            return (
              <motion.div
                key={game.name}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="studio-card"
                  style={{
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                  }}
                >
                  {/* Image Area */}
                  <div
                    style={{
                      height: '13rem',
                      position: 'relative',
                      overflow: 'hidden',
                      background: game.gradient,
                    }}
                  >
                    {/* Watermark text */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '2.5rem',
                        color: 'rgba(255,255,255,0.08)',
                        pointerEvents: 'none',
                      }}
                    >
                      {game.name}
                    </div>

                    {/* Genre Badge */}
                    <div
                      className={game.genreStyle === 'green' ? '' : game.genreStyle}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        borderRadius: '9999px',
                        padding: '0.25rem 0.75rem',
                        fontSize: '0.75rem',
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 500,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        ...(game.genreStyle === 'green' && {
                          border: '1px solid rgba(100,255,100,0.25)',
                          background: 'rgba(100,255,100,0.05)',
                          color: '#64FF64',
                        }),
                      }}
                    >
                      {game.genre}
                    </div>

                    {/* Status Badge */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        borderRadius: '9999px',
                        padding: '0.25rem 0.75rem',
                        fontSize: '0.75rem',
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 500,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        ...(game.statusStyle === 'amber' && {
                          background: 'rgba(255,184,0,0.1)',
                          border: '1px solid rgba(255,184,0,0.25)',
                          color: 'var(--neon-amber)',
                        }),
                        ...(game.statusStyle === 'green' && {
                          background: 'rgba(100,255,100,0.1)',
                          border: '1px solid rgba(100,255,100,0.25)',
                          color: '#64FF64',
                        }),
                        ...(game.statusStyle === 'default' && {
                          background: 'rgba(255,255,255,0.03)',
                          backdropFilter: 'blur(12px)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: 'rgba(255,255,255,0.6)',
                        }),
                      }}
                    >
                      {game.status}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, position: 'relative' }}>
                    {/* Game Number */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '1.5rem',
                        right: '1.5rem',
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '3rem',
                        color: 'rgba(255,255,255,0.06)',
                        lineHeight: 1,
                        pointerEvents: 'none',
                      }}
                    >
                      {game.number}
                    </div>

                    {/* Game Name */}
                    <h3
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '1.8rem',
                        color: 'white',
                        letterSpacing: '0.04em',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {game.name}
                    </h3>

                    {/* Tagline */}
                    <p
                      style={{
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: '0.82rem',
                        fontWeight: 300,
                        color: 'rgba(255,255,255,0.45)',
                        lineHeight: 1.7,
                        marginBottom: '1.25rem',
                      }}
                    >
                      {game.tagline}
                    </p>

                    {/* Divider */}
                    <div
                      style={{
                        height: '1px',
                        background: 'rgba(255,255,255,0.06)',
                        marginBottom: '1.25rem',
                      }}
                    />

                    {/* Bottom Row */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 'auto',
                      }}
                    >
                      {/* Platform Pills */}
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {game.platforms.map((platform) => (
                          <div
                            key={platform}
                            style={{
                              borderRadius: '9999px',
                              padding: '0.125rem 0.5rem',
                              fontSize: '0.65rem',
                              fontFamily: "'Barlow Condensed', sans-serif",
                              border: '1px solid rgba(255,255,255,0.12)',
                              background: 'rgba(255,255,255,0.04)',
                              color: 'rgba(255,255,255,0.45)',
                            }}
                          >
                            {platform}
                          </div>
                        ))}
                      </div>

                      {/* CTA Button */}
                      <button
                        className="liquid-glass"
                        style={{
                          borderRadius: '9999px',
                          padding: '0.375rem 1rem',
                          fontSize: '0.75rem',
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontWeight: 500,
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
                          e.currentTarget.style.color = 'white';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        {game.cta}
                        <IconComponent size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default GamesSection;
