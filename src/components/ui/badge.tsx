import * as React from 'react';

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'secondary' | 'outline';
};

const variantToClassName: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  outline: 'border border-input text-foreground',
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = '', variant = 'default', ...props }, ref) => {
    const classes = `${variantToClassName[variant]} inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${className}`;
    return <span ref={ref} className={classes} {...props} />;
  }
);

Badge.displayName = 'Badge';

export default Badge;


