// button component with tailwind
import React from 'react';

type ButtonProps = {
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  children?: React.ReactNode;
};
const Button: React.FC<ButtonProps> = ({
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  children
}: ButtonProps) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none';
  const variantClasses = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700',
    secondary:
      'bg-black text-white hover:bg-gray-700',
    tertiary:
      'bg-transparent text-blue-600 hover:bg-blue-50',
  };
  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-5 py-3 text-lg',
  };

  return (
    <button
      type="button"
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
export default Button;
