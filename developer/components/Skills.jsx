'use client';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};
const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
};

export default function Skills({ skills }) {
  return (
    <motion.section
      className="mb-10 dev-section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold neon-text-green border-b-2 border-green-400 pb-4 mb-6">Skills</h2>
      <motion.div
        className="flex flex-wrap gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill, idx) => (
          <motion.span
            key={idx}
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            className="px-5 py-2 border-2 border-green-400 text-green-400 rounded-full font-medium cursor-pointer hover:bg-green-400 hover:text-gray-900 transition-all duration-300"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </motion.section>
  );
}