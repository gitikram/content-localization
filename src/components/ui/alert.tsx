import * as React from 'react';

type AlertVariant = 'default' | 'destructive';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

export function Alert({ className = '', variant = 'default', ...props }: AlertProps) {
  const variantClasses =
    variant === 'destructive'
      ? 'text-destructive border-destructive/50 bg-background'
      : 'text-foreground bg-background';

  const classes = [
    'relative w-full rounded-lg border p-4',
    variantClasses,
    className,
  ].join(' ');

  return <div role="alert" className={classes} {...props} />;
}

export function AlertDescription({ className = '', ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={["text-sm", className].join(' ')} {...props} />;
}

export default Alert;


