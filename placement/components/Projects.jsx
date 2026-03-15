'use client';
import { motion } from 'framer-motion';

export default function Projects({ projects }) {
  return (
    <section style={{ padding: '3rem 2rem', background: 'rgba(255, 255, 255, 0.7)', borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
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
          Projects
        </motion.h2>

        <div style={{ width: '3rem', height: '3px', background: '#6366f1', borderRadius: '2px', marginBottom: '2rem' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '1.5rem' }}>
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                background: '#fff',
                border: '1px solid #e0e7ff',
                borderRadius: '10px',
                padding: '1.5rem',
                boxShadow: '0 2px 12px rgba(99,102,241,0.08)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.18)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(99,102,241,0.08)';
              }}
            >
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.2rem',
                fontWeight: 600,
                color: '#1e1b4b',
                marginBottom: '0.5rem',
              }}>
                {proj.title}
              </h3>

              <p style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.875rem',
                color: '#6b7280',
                lineHeight: 1.7,
                marginBottom: '1rem',
              }}>
                {proj.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                {proj.tech_stack.map((tech, i) => (
                  <span key={i} style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: '0.75rem',
                    padding: '0.2rem 0.7rem',
                    background: '#f5f3ff',
                    color: '#6366f1',
                    borderRadius: '999px',
                    border: '1px solid #c7d2fe',
                  }}>
                    {tech}
                  </span>
                ))}
              </div>

              {/* ✅ Proper anchor tag */}
              <a
                href={proj.link}
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#6366f1',
                  textDecoration: 'none',
                  display: 'inline-block',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}