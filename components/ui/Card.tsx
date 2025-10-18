
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={`bg-brand-surface-light dark:bg-brand-surface border border-gray-200 dark:border-gray-800 rounded-xl p-4 md:p-6 shadow-lg ${className}`}>
      {children}
    </div>
  );
};

export default Card;
