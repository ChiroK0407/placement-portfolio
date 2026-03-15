'use client';

import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: 'easeOut' },
  },
};

export default function Hero({ name, photo_url, short_bio, links }) {
  return (
    <motion.section
      className="text-center mb-10 py-20 dev-section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {photo_url && (
        <motion.div variants={itemVariants} className="mb-6">
          <img
            src={photo_url}
            alt={name}
            style={{
              width: '10rem',
              height: '10rem',
              objectFit: 'cover',
              borderRadius: '50%',
              margin: '0 auto',
              display: 'block',
              border: '2px solid #00ff88',
            }}
          />
        </motion.div>
      )}

      {/* Solid backdrop only around text content */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'inline-block',
          background: 'rgba(0, 5, 15, 0.3)',
          backdropFilter: 'blur(10px)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 255, 136, 0.2)',
          padding: '1.5rem 3rem',
          marginTop: '1rem',
        }}
      >
        <h1
          className="neon-text-green mb-4"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '3rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}
        >
          {name}
        </h1>
        <p
          className="text-gray-300 mt-2 text-lg max-w-2xl mx-auto"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 400,
            fontSize: '0.9rem',
            letterSpacing: '0.08em',
          }}
        >
          {short_bio}
        </p>
        <div className="flex justify-center gap-8 mt-8">
          <a href={links.github}
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.8rem', letterSpacing: '0.1em' }}
            className="px-6 py-2 border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 transition-all duration-300 rounded font-semibold">
            GitHub
          </a>
          <a href={links.linkedin}
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.8rem', letterSpacing: '0.1em' }}
            className="px-6 py-2 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900 transition-all duration-300 rounded font-semibold">
            LinkedIn
          </a>
          <a href={links.resume}
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.8rem', letterSpacing: '0.1em' }}
            className="px-6 py-2 border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 transition-all duration-300 rounded font-semibold">
            Resume
          </a>
        </div>
      </motion.div>
    </motion.section>
  );
}