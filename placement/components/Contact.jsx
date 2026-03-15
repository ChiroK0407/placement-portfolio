'use client';
import { motion } from 'framer-motion';

export default function Contact({ links, email, name }) {
  return (
    <section style={{ padding: '3rem 2rem', background: 'rgba(255, 255, 255, 0.7)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2rem',
            fontWeight: 700,
            color: '#1e1b4b',
            marginBottom: '0.4rem',
          }}
        >
          Get In Touch
        </motion.h2>

        <div style={{
          width: '3rem',
          height: '3px',
          background: '#6366f1',
          borderRadius: '2px',
          margin: '0 auto 1.5rem'
        }} />

        <p style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.95rem',
          color: '#6b7280',
          marginBottom: '2rem',
        }}>
          Open to internships, research collaborations, and placement opportunities.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}
        >
          {/* Email Button */}
          <a
            href={`mailto:${email}`}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 600,
              padding: '0.7rem 1.8rem',
              background: '#6366f1',
              color: '#fff',
              borderRadius: '6px',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(99,102,241,0.3)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.07)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.5)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(99,102,241,0.3)';
            }}
          >
            Email Me
          </a>

          {/* LinkedIn Button */}
          <a
            href={links.linkedin}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '0.7rem 1.8rem',
              background: 'transparent',
              color: '#6366f1',
              border: '2px solid #6366f1',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.07)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            LinkedIn
          </a>

          {/* GitHub Button */}
          <a
            href={links.github}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '0.7rem 1.8rem',
              background: 'transparent',
              color: '#6366f1',
              border: '2px solid #6366f1',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.07)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            GitHub
          </a>
        </motion.div>

        <p style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.75rem',
          color: '#9ca3af',
          marginTop: '3rem',
        }}>
          © 2026 {name}. Built with Next.js.
        </p>
      </div>
    </section>
  );
}