'use client';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.25 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9 } },
};

export default function Projects({ projects }) {
  return (
    <motion.section
      className="mb-10 dev-section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold neon-text-blue border-b-2 border-blue-400 pb-4 mb-6">
        Projects
      </h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((proj, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="p-6 border-2 border-blue-400 rounded-lg transition-all duration-300 hover:bg-blue-400/10"
style={{ background: '#0d1117' }}
          >
            <h3 className="text-xl font-bold neon-text-green mb-3">
              {proj.title}
            </h3>
            <p className="text-gray-400 mb-3">
              {proj.description}
            </p>
            <p className="text-sm text-green-400 mb-4">
              Tech: {proj.tech_stack.join(', ')}
            </p>
            <a
              href={proj.link}
              className="inline-block px-4 py-2 border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900 transition-all duration-300 rounded font-semibold"
            >
              → View Project
            </a>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}