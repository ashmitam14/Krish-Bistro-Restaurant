import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) => {
  const baseStyles = 'px-6 py-2.5 rounded-full font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-burgundy text-white hover:bg-burgundy-dark shadow-md hover:shadow-lg',
    secondary: 'bg-rose-light text-burgundy hover:bg-burgundy/10 border border-burgundy/20 hover:border-burgundy/40 shadow-sm',
    outline: 'border border-burgundy text-burgundy hover:bg-rose-light shadow-sm',
    text: 'text-burgundy hover:text-burgundy-dark px-2 py-1 font-semibold flex items-center gap-1 hover:underline'
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
