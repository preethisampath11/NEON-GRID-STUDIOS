import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Share2, Mail } from 'lucide-react';

const TeamSection = () => {
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' });

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const teamMembers = [
    {
      initials: 'AX',
      gradient: 'linear-gradient(135deg, #FF2D6B, #BF00FF)',
      role: 'CREATIVE DIRECTOR',
      name: 'Alex Reyes',
      bio: '10 years building worlds. Obsessed with atmosphere and narrative design.',
    },
    {
      initials: 'MK',
      gradient: 'linear-gradient(135deg, #00F5FF, #0055FF)',
      role: 'LEAD DEVELOPER',
      name: 'Maya Kim',
      bio: 'Engine wizard. Makes the impossible run at 144fps.',
    },
    {
      initials: 'JR',
      gradient: 'linear-gradient(135deg, #BF00FF, #FF2D6B)',
      role: 'ART DIRECTOR',
      name: 'Jordan Rivers',
      bio: 'Every frame is a painting. Every painting is a world.',
    },
    {
      initials: 'SL',
      gradient: 'linear-gradient(135deg, #FFB800, #FF2D6B)',
      role: 'SOUND DESIGNER',
      name: 'Sam Lee',
      bio: "The sounds you don't notice are the ones doing the most work.",
    },
  ];

  return (
    <section
      id="team"
      style={{
        background: '#050508',
        padding: '8rem 1.5rem 10rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background image with overlays */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <img
          src="/projects-bg.jpg"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            opacity: 0.25,
            pointerEvents: 'none',
          }}
          alt="Projects background"
        />
        {/* Dark overlay wash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.55)',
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
            // THE TEAM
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
            <span style={{ color: 'white' }}>THE</span>
            <span className="neon-pink-text" style={{ marginLeft: '0.5rem' }}>
              ARCHITECTS
            </span>
          </motion.h2>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          ref={gridRef}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2rem',
          }}
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.name}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="studio-card"
                style={{
                  borderRadius: '2rem',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                {/* Avatar Circle */}
                <div
                  style={{
                    width: '4rem',
                    height: '4rem',
                    borderRadius: '50%',
                    background: member.gradient,
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: '1.4rem',
                      color: 'white',
                    }}
                  >
                    {member.initials}
                  </div>
                </div>

                {/* Role Badge */}
                <div
                  className="section-badge"
                  style={{
                    fontSize: '0.62rem',
                    display: 'inline-flex',
                    marginBottom: '0.5rem',
                  }}
                >
                  {member.role}
                </div>

                {/* Name */}
                <h3
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '1.4rem',
                    color: 'white',
                    letterSpacing: '0.04em',
                  }}
                >
                  {member.name}
                </h3>

                {/* Bio */}
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.82rem',
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.7,
                    marginTop: '0.75rem',
                  }}
                >
                  {member.bio}
                </p>

                {/* Social Icons */}
                <div
                  style={{
                    marginTop: '1rem',
                    display: 'flex',
                    gap: '0.5rem',
                  }}
                >
                  <button
                    className="liquid-glass"
                    style={{
                      width: '2rem',
                      height: '2rem',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 200ms',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      const icon = e.currentTarget.querySelector('svg');
                      if (icon) icon.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      const icon = e.currentTarget.querySelector('svg');
                      if (icon) icon.style.color = 'rgba(255,255,255,0.55)';
                    }}
                  >
                    <Share2 size={14} style={{ color: 'rgba(255,255,255,0.55)' }} />
                  </button>
                  <button
                    className="liquid-glass"
                    style={{
                      width: '2rem',
                      height: '2rem',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 200ms',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      const icon = e.currentTarget.querySelector('svg');
                      if (icon) icon.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      const icon = e.currentTarget.querySelector('svg');
                      if (icon) icon.style.color = 'rgba(255,255,255,0.55)';
                    }}
                  >
                    <Mail size={14} style={{ color: 'rgba(255,255,255,0.55)' }} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
