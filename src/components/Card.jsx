import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {boolean} [props.hoverEffect=true] - Whether to apply hover effects.
 */
const Card = ({ children, className = '', hoverEffect = true }) => {
  const motionProps = hoverEffect
    ? {
        whileHover: { scale: 1.02, boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.1)' },
        transition: { duration: 0.3 }
      }
    : {};

  return (
    <motion.div
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
};

export default Card;