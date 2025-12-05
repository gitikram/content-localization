/*
 * BUTTON COMPONENT - UPDATED STYLES
 * 
 * Design:
 * - Clean, modern button styles matching reference
 * - Proper padding and rounded corners
 * - Smooth transitions
 * - Multiple variants for different use cases
 */

import * as React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'lg';
};

// Variant styles - updated for modern look
const variantToClassName: Record<NonNullable<ButtonProps['variant']>, string> = {
  default:
    'bg-purple-600 text-white hover:bg-purple-700 shadow-sm hover:shadow-md',
  secondary:
    'bg-gray-100 text-gray-900 hover:bg-gray-200',
  outline:
    'border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400',
  ghost:
    'bg-transparent text-gray-700 hover:bg-gray-100',
  destructive:
    'bg-red-500 text-white hover:bg-red-600 shadow-sm',
};

// Size styles - updated padding
const sizeToClassName: Record<NonNullable<ButtonProps['size']>, string> = {
  default: 'px-5 py-2.5 text-sm',
  sm: 'px-4 py-2 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
    // Combine all classes with proper spacing and transitions
    const classes = `
      ${variantToClassName[variant]} 
      ${sizeToClassName[size]} 
      rounded-lg 
      font-medium 
      transition-all 
      duration-200 
      inline-flex 
      items-center 
      justify-center 
      gap-2
      cursor-pointer
      disabled:opacity-50 
      disabled:cursor-not-allowed
      ${className}
    `.trim().replace(/\s+/g, ' ');

    return <button ref={ref} className={classes} {...props} />;
  }
);

Button.displayName = 'Button';

export default Button;
