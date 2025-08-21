import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - The button's visual style.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {Function} [props.onClick] - Click handler.
 * @param {string} [props.type='button'] - Button type (e.g., 'submit', 'button').
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 */
const Button = ({ variant = 'primary', className = '', children, onClick, type = 'button', disabled = false }) => {
  let baseClasses = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-opacity-90 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-dark hover:bg-opacity-90 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-opacity-90 focus:ring-primary';
  }

  if (disabled) {
    baseClasses += ' opacity-50 cursor-not-allowed';
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

export default Button;