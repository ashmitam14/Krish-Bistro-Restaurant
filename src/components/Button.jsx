import React from 'react';
import Link from 'next/link';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  href,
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
    text: 'text-burgundy hover:text-burgundy-dark px-2 py-1 font-semibold flex items-center gap-1 hover:underline',
    cta: '!rounded-2xl px-6 py-3.5 bg-burgundy text-white font-semibold shadow-[0_16px_32px_rgba(92,6,28,0.18)] hover:bg-burgundy-dark hover:shadow-[0_20px_40px_rgba(92,6,28,0.24)]',
    'cta-light': '!rounded-2xl px-6 py-3.5 bg-white text-burgundy font-semibold shadow-lg hover:bg-cream hover:text-burgundy-dark',
    'cta-secondary': '!rounded-2xl px-6 py-3.5 border border-white/35 bg-white/10 text-white font-semibold backdrop-blur-sm hover:bg-white/15',
  };

  const combinedClassName = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <Link className={combinedClassName} href={href} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combinedClassName}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
