'use client';
import { motion } from 'framer-motion';

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

export default function Achievements({ achievements }) {
  return (
    <motion.section
      className="mb-10 dev-section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold neon-text-blue border-b-2 border-blue-400 pb-4 mb-6">Achievements</h2>
      <motion.ul
        className="space-y-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        {achievements.map((ach, idx) => (
          <motion.li
            key={idx}
            variants={itemVariants}
            className="flex items-start gap-3 text-gray-300"
          >
            <span className="text-green-400 font-bold text-lg mt-1">✦</span>
            <span>{ach}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}