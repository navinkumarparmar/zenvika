import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Button({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary', // primary, secondary, outline, success
  className = '',
  icon,
  iconPosition = 'right',
  disabled = false,
}) {
  const baseClasses = `btn btn-${variant} ${className}`;

  const buttonContent = (
    <>
      {icon && iconPosition === 'left' && <span className="btn-icon">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="btn-icon">{icon}</span>}
    </>
  );

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02, y: -2 },
    whileTap: disabled ? {} : { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 15 },
  };

  if (to && !disabled) {
    return (
      <motion.div {...motionProps} style={{ display: 'inline-block' }}>
        <Link to={to} className={baseClasses}>
          {buttonContent}
        </Link>
      </motion.div>
    );
  }

  if (href && !disabled) {
    return (
      <motion.div {...motionProps} style={{ display: 'inline-block' }}>
        <a href={href} target="_blank" rel="noopener noreferrer" className={baseClasses}>
          {buttonContent}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      className={baseClasses}
      onClick={onClick}
      disabled={disabled}
      style={{ opacity: disabled ? 0.6 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      {buttonContent}
    </motion.button>
  );
}
