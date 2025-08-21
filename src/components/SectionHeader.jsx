import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Section Header component.
 * @param {object} props - Component props.
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 */
const SectionHeader = ({ title, subtitle, className = '' }) => {
  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={headerVariants}
      className={`text-center mb-12 ${className}`}
    >
      <h2 className="text-4xl font-bold text-primary mb-4">{title}</h2>
      {subtitle && (
        <p className="text-lg text-dark max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;