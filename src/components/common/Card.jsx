import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = false,
  padding = 'normal',
  ...props 
}) => {
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    normal: 'p-4',
    lg: 'p-6'
  };
  
  return (
    <div
      className={`
        bg-white rounded-lg shadow-sm border border-gray-200
        ${paddingStyles[padding]}
        ${hover ? 'hover:shadow-md transition-shadow duration-200 cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

// Sub-components for better structure
Card.Header = ({ children, className = '' }) => (
  <div className={`border-b border-gray-200 pb-3 mb-3 ${className}`}>
    {children}
  </div>
);

Card.Body = ({ children, className = '' }) => (
  <div className={className}>
    {children}
  </div>
);

Card.Footer = ({ children, className = '' }) => (
  <div className={`border-t border-gray-200 pt-3 mt-3 ${className}`}>
    {children}
  </div>
);

export default Card;
