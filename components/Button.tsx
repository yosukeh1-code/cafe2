import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'text';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "px-6 py-3 transition-all duration-300 font-serif tracking-wider text-sm md:text-base";
  
  const variants = {
    primary: "bg-coffee-dark text-white hover:bg-coffee-medium",
    outline: "border border-coffee-dark text-coffee-dark hover:bg-coffee-dark hover:text-white",
    text: "text-coffee-dark hover:text-coffee-medium underline underline-offset-4"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};