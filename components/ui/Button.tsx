
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseClasses = "px-4 py-2 rounded-md font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-light dark:focus:ring-offset-brand-dark disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-brand-orange to-brand-red text-white shadow-md hover:shadow-glow-orange-sm focus:ring-brand-orange',
    secondary: 'bg-brand-surface-light dark:bg-brand-surface text-brand-text-secondary-light dark:text-brand-text-secondary border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-brand-text-light dark:hover:text-white focus:ring-gray-500',
    danger: 'bg-brand-red/10 dark:bg-brand-red/20 text-brand-red border border-brand-red/30 dark:border-brand-red/50 hover:bg-brand-red/20 dark:hover:bg-brand-red/40 hover:text-brand-red dark:hover:text-white focus:ring-brand-red',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
