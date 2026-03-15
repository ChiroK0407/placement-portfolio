'use client';
import { motion } from 'framer-motion';

export default function Contact({ links }) {
  return (
    <motion.footer
      className="text-center p-8 border-t-2 border-green-400 rounded-lg mt-12 dev-section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-3xl font-bold neon-text-green mb-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Let's Connect
      </motion.h2>
      <motion.p
        className="text-gray-400 mb-4 text-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Email: <span className="text-gray-100">{links.email}</span>
      </motion.p>
      <motion.div
        className="mt-6 flex justify-center gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <a href={links.github}
          className="px-6 py-2 border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 transition-all duration-300 rounded font-semibold">
          GitHub
        </a>
        <a href={links.linkedin}
          className="px-6 py-2 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900 transition-all duration-300 rounded font-semibold">
          LinkedIn
        </a>
      </motion.div>
    </motion.footer>
  );
}