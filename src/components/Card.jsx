import React from 'react';
import { motion } from 'framer-motion';

function Card({ title, description, imageUrl, children, className = '' }) {
  return (
    <motion.div
      className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title || 'Card image'}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      )}
      <div className="p-6">
        {title && <h3 className="text-2xl font-semibold text-secondary mb-3">{title}</h3>}
        {description && <p className="text-text-light mb-4">{description}</p>}
        {children}
      </div>
    </motion.div>
  );
}

export default Card;