'use client';
import { motion } from 'framer-motion';

export default function Skills({ skills }) {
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
          Skills
        </motion.h2>
        <div style={{ width: '3rem', height: '3px', background: '#6366f1', borderRadius: '2px', marginBottom: '2rem' }} />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
        >
          {skills.map((skill, idx) => (
            <span key={idx} style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '0.4rem 1.1rem',
              background: '#f5f3ff',
              color: '#6366f1',
              borderRadius: '999px',
              border: '1px solid #c7d2fe',
            }}>
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}