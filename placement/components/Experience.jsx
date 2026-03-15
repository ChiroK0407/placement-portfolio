'use client';
import { motion } from 'framer-motion';

export default function Experience({ experiences }) {
  return (
    <section style={{ padding: '3rem 2rem', background: 'rgba(250, 250, 250, 0.7)', borderBottom: '1px solid #f0f0f0' }}>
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
          Experience
        </motion.h2>
        <div style={{ width: '3rem', height: '3px', background: '#6366f1', borderRadius: '2px', marginBottom: '2rem' }} />
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            style={{
              display: 'flex',
              gap: '1.5rem',
              marginBottom: '2rem',
              alignItems: 'flex-start',
            }}
          >
            {/* Timeline dot */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '4px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#6366f1', flexShrink: 0 }} />
              {idx < experiences.length - 1 && (
                <div style={{ width: '2px', flex: 1, background: '#e0d7ff', marginTop: '6px', minHeight: '40px' }} />
              )}
            </div>
            {/* Content */}
            <div style={{ flex: 1, paddingBottom: '1rem' }}>
              <h3 style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '1.05rem',
                fontWeight: 600,
                color: '#1e1b4b',
                marginBottom: '0.2rem',
              }}>
                {exp.role} <span style={{ color: '#6366f1' }}>@ {exp.company}</span>
              </h3>
              <p style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.8rem',
                color: '#9ca3af',
                marginBottom: '0.5rem',
              }}>
                {exp.duration}
              </p>
              <p style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.9rem',
                color: '#4b5563',
                lineHeight: 1.7,
              }}>
                {exp.details}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}