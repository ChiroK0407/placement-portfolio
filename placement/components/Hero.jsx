'use client';
import { motion } from 'framer-motion';

export default function Hero({ name, photo_url, short_bio, links, email }) {
  return (
    <section style={{
      background: 'rgba(248, 247, 255, 0)',
      padding: '4rem 2rem',
      borderBottom: '1px solid #e0d7ff',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '3rem', flexWrap: 'wrap' }}>
        
        {/* Photo */}
        {photo_url && (
          <motion.img
            src={photo_url}
            alt={name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid #6366f1',
              boxShadow: '0 8px 30px rgba(99, 102, 241, 0.25)',
              flexShrink: 0,
            }}
          />
        )}

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ flex: 1, minWidth: '260px' }}
        >
          <p style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '0.85rem',
            fontWeight: 500,
            color: '#6366f1',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}>
            Portfolio
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '3rem',
            fontWeight: 700,
            color: '#1e1b4b',
            lineHeight: 1.1,
            marginBottom: '1rem',
          }}>
            {name}
          </h1>
          <p style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '1rem',
            fontWeight: 300,
            color: '#4b5563',
            lineHeight: 1.7,
            marginBottom: '1.5rem',
            maxWidth: '480px',
          }}>
            {short_bio}
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={links.resume} style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 600,
              padding: '0.6rem 1.6rem',
              background: '#6366f1',
              color: '#fff',
              borderRadius: '6px',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.07)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.5)';
                    }}
            onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(99,102,241,0.35)';
                    }}
            >
              Download CV
            </a>
            <a href={links.linkedin} style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '0.6rem 1.6rem',
              background: 'transparent',
              color: '#6366f1',
              border: '2px solid #6366f1',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.07)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.5)';
                    }}
            onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(99,102,241,0.35)';
                    }}
            >
              LinkedIn
            </a>
            <a href={links.github} style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '0.6rem 1.6rem',
              background: 'transparent',
              color: '#6366f1',
              border: '2px solid #6366f1',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.07)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.5)';
                    }}
            onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(99,102,241,0.35)';
                    }}
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}