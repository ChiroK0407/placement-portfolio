'use client';
import { motion } from 'framer-motion';

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.0 } },
};

export default function Experience({ experiences }) {
  return (
    <motion.section
      className="mb-10 dev-section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold neon-text-green border-b-2 border-green-400 pb-4 mb-6">Experience</h2>
      {experiences.map((exp, idx) => (
        <motion.div
          key={idx}
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-6 p-5 border-l-4 border-green-400 rounded hover:bg-white/5 transition-all duration-300"
        >
          <h3 className="text-lg font-bold text-green-400">
            {exp.role} <span className="text-blue-400">@</span> {exp.company}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{exp.duration}</p>
          <p className="text-gray-300 mt-2">{exp.details}</p>
        </motion.div>
      ))}
    </motion.section>
  );
}