import { useState } from 'react';
import { Share2, Mail, Video, Gamepad2 } from 'lucide-react';

const Footer = () => {
  const [emailInput, setEmailInput] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', emailInput);
    setEmailInput('');
  };

  return (
    <footer
      style={{
        background: '#050508',
        padding: '0 1.5rem 3rem',
        position: 'relative',
      }}
    >
      {/* Top Divider */}
      <div
        style={{
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
          marginBottom: '2.5rem',
        }}
      />

      {/* Main Content - 3 Columns */}
      <div
        style={{
          maxWidth: '68rem',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          marginBottom: '3rem',
        }}
      >
        {/* Responsive Grid - Stack on mobile, 3 cols on desktop */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
          }}
        >
          {/* LEFT COLUMN - Branding */}
          <div>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1.6rem',
                color: 'white',
                letterSpacing: '0.08em',
              }}
            >
              NEON GRID
            </div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.35em',
                color: 'var(--neon-pink)',
                marginTop: '0.125rem',
                textTransform: 'uppercase',
              }}
            >
              STUDIOS
            </div>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: '0.82rem',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.35)',
                marginTop: '0.75rem',
                maxWidth: '220px',
                lineHeight: 1.7,
              }}
            >
              Independent game studio. Building worlds worth getting lost in.
            </p>

            {/* Social Icons */}
            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                gap: '0.75rem',
              }}
            >
              {[
                { Icon: Share2, label: 'GitHub' },
                { Icon: Mail, label: 'Email' },
                { Icon: Video, label: 'YouTube' },
                { Icon: Gamepad2, label: 'Twitch' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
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
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    const icon = e.currentTarget.querySelector('svg');
                    if (icon) icon.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    const icon = e.currentTarget.querySelector('svg');
                    if (icon) icon.style.color = 'rgba(255,255,255,0.50)';
                  }}
                >
                  <Icon size={14} style={{ color: 'rgba(255,255,255,0.50)' }} />
                </button>
              ))}
            </div>
          </div>

          {/* CENTER COLUMN - Navigation Links */}
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.30)',
                marginBottom: '1rem',
              }}
            >
              NAVIGATE
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              {['Games', 'Studio', 'Team', 'Careers', 'Press Kit'].map((link) => (
                <button
                  key={link}
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.85rem',
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.45)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'color 200ms',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                  }}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN - Newsletter */}
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.30)',
                marginBottom: '1rem',
              }}
            >
              NEWSLETTER
            </div>
            <p
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: '0.82rem',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.40)',
                marginBottom: '1rem',
              }}
            >
              Get updates on our games and studio news.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: '0.75rem',
                  paddingLeft: '1rem',
                  paddingRight: '1rem',
                  paddingTop: '0.625rem',
                  paddingBottom: '0.625rem',
                  fontSize: '0.875rem',
                  fontFamily: "'Barlow', sans-serif",
                  fontWeight: 300,
                  color: 'white',
                  outline: 'none',
                  transition: 'all 200ms',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0,245,255,0.30)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)';
                }}
              />
              <button
                type="submit"
                className="cyan-glass"
                style={{
                  borderRadius: '0.75rem',
                  paddingLeft: '1.25rem',
                  paddingRight: '1.25rem',
                  paddingTop: '0.625rem',
                  paddingBottom: '0.625rem',
                  fontSize: '0.875rem',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  border: 'none',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  transition: 'all 200ms',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                JOIN
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: '68rem',
          margin: '0 auto',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 400,
            letterSpacing: '0.08em',
            color: 'rgba(255,255,255,0.25)',
            textTransform: 'uppercase',
          }}
        >
          © 2025 NEON GRID STUDIOS. ALL RIGHTS RESERVED.
        </div>
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 400,
            letterSpacing: '0.08em',
            color: 'rgba(255,255,255,0.25)',
            textTransform: 'uppercase',
            display: 'flex',
            gap: '1rem',
          }}
        >
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              transition: 'color 200ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.25)';
            }}
          >
            PRIVACY POLICY
          </button>
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              transition: 'color 200ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.25)';
            }}
          >
            TERMS
          </button>
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              transition: 'color 200ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.25)';
            }}
          >
            COOKIES
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
