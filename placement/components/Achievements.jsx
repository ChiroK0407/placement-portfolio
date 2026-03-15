'use client';
import { motion } from 'framer-motion';

export default function Achievements({ achievements }) {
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
          Achievements
        </motion.h2>
        <div style={{ width: '3rem', height: '3px', background: '#6366f1', borderRadius: '2px', marginBottom: '2rem' }} />
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {achievements.map((ach, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.95rem',
                color: '#374151',
                padding: '0.85rem 1rem',
                marginBottom: '0.75rem',
                background: '#fff',
                border: '1px solid #e0e7ff',
                borderLeft: '4px solid #6366f1',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <span style={{ color: '#6366f1', fontSize: '1rem' }}>✦</span>
              {ach}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}