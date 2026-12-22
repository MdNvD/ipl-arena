import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'primary-on-dark' | 'secondary' | 'ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  'primary-on-dark': 'btn-primary-on-dark',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: 'px-3.5 py-1.5 text-[10px] tracking-[0.14em]',
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs tracking-[0.16em]',
  lg: 'px-7 py-3.5 text-xs tracking-[0.16em]',
};

function buttonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: ButtonStyleOptions = {}): string {
  return [
    'btn-base inline-flex items-center justify-center gap-2 rounded-full font-grotesk font-bold uppercase',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<ButtonStyleOptions, 'className'> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export interface LinkButtonProps
  extends LinkProps,
    Omit<ButtonStyleOptions, 'className'> {}

export const LinkButton = React.forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth = false, className = '', ...props }, ref) => (
    <Link
      ref={ref}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    />
  )
);
LinkButton.displayName = 'LinkButton';

export interface AnchorButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    Omit<ButtonStyleOptions, 'className'> {}

export const AnchorButton = React.forwardRef<HTMLAnchorElement, AnchorButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth = false, className = '', ...props }, ref) => (
    <a
      ref={ref}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    />
  )
);
AnchorButton.displayName = 'AnchorButton';
