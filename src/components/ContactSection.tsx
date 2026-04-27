import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Share2, MessageCircle, Send } from 'lucide-react';

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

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

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.09)',
    borderRadius: '12px',
    padding: '0.875rem 1.25rem',
    color: 'white',
    fontFamily: "'Barlow', sans-serif",
    fontWeight: 300,
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 200ms',
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = 'rgba(0,245,255,0.35)';
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,245,255,0.08)';
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)';
    e.currentTarget.style.boxShadow = 'none';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      style={{
        background: 'linear-gradient(to bottom, #050508, #080812, #050508)',
        padding: '10rem 1.5rem 12rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(255,45,107,0.06) 0%, transparent 65%)',
          filter: 'blur(100px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={containerVariants}
        style={{
          maxWidth: '42rem',
          margin: '0 auto',
          zIndex: 2,
          position: 'relative',
        }}
      >
        {/* Badge */}
        <motion.div className="section-badge" variants={itemVariants} style={{ justifyContent: 'center' }}>
          // CONTACT
        </motion.div>

        {/* Headline */}
        <motion.h2
          variants={itemVariants}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(3.5rem, 8vw, 6rem)',
            lineHeight: 0.88,
            marginTop: '1.5rem',
            marginBottom: '1rem',
          }}
        >
          <div style={{ color: 'white' }}>LET'S BUILD</div>
          <div className="neon-cyan-text">TOGETHER</div>
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: '1rem',
            fontWeight: 300,
            color: 'rgba(255,255,255,0.50)',
            maxWidth: '380px',
            margin: '0 auto 3rem',
          }}
        >
          Working on something ambitious? We want to hear about it.
        </motion.p>

        {/* Contact Form */}
        <motion.form variants={itemVariants} onSubmit={handleSubmit}>
          <div
            className="studio-card"
            style={{
              borderRadius: '3rem',
              padding: '2rem',
              textAlign: 'left',
            }}
          >
            {/* Name & Email Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1rem',
              }}
            >
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                style={inputStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                style={inputStyle}
              />
            </div>

            {/* Subject */}
            <input
              type="text"
              name="subject"
              placeholder="What's this about?"
              value={formData.subject}
              onChange={handleChange}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              style={{ ...inputStyle, marginBottom: '1rem' }}
            />

            {/* Message */}
            <textarea
              name="message"
              placeholder="Tell us about your project, collab idea, or just say hi..."
              value={formData.message}
              onChange={handleChange}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              style={{
                ...inputStyle,
                height: '140px',
                resize: 'none',
                marginBottom: '1.5rem',
              }}
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="neon-glass"
              style={{
                width: '100%',
                borderRadius: '0.75rem',
                padding: '0.875rem',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 200ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(255,45,107,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px rgba(255,45,107,0.2)';
              }}
            >
              Send Message
              <Send size={16} />
            </button>
          </div>
        </motion.form>

        {/* Direct Contact Methods */}
        <motion.div variants={itemVariants} style={{ marginTop: '2.5rem' }}>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '0.65rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.25)',
              marginBottom: '1.25rem',
            }}
          >
            OR REACH US DIRECTLY
          </div>

          <div
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {/* Email Card */}
            <div
              className="liquid-glass"
              style={{
                borderRadius: '1.25rem',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <Mail size={16} style={{ color: 'var(--neon-cyan)' }} />
              <div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    color: 'rgba(255,255,255,0.35)',
                  }}
                >
                  EMAIL
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.85rem',
                    fontWeight: 400,
                    color: 'white',
                  }}
                >
                  hello@neongrid.io
                </div>
              </div>
            </div>

            {/* Twitter Card */}
            <div
              className="liquid-glass"
              style={{
                borderRadius: '1.25rem',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <Share2 size={16} style={{ color: 'var(--neon-cyan)' }} />
              <div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    color: 'rgba(255,255,255,0.35)',
                  }}
                >
                  TWITTER
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.85rem',
                    fontWeight: 400,
                    color: 'white',
                  }}
                >
                  @NeonGridStudios
                </div>
              </div>
            </div>

            {/* Discord Card */}
            <div
              className="liquid-glass"
              style={{
                borderRadius: '1.25rem',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <MessageCircle size={16} style={{ color: 'var(--neon-cyan)' }} />
              <div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    color: 'rgba(255,255,255,0.35)',
                  }}
                >
                  DISCORD
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.85rem',
                    fontWeight: 400,
                    color: 'white',
                  }}
                >
                  discord.gg/neongrid
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
