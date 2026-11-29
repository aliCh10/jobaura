import type {ComponentProps, ReactNode} from 'react';
import {Link} from '@/i18n/navigation';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-600 text-white shadow-soft hover:bg-primary-700 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400',
  outline:
    'border border-primary-200 bg-surface text-primary-700 hover:border-primary-400 hover:bg-primary-50 dark:border-gold-500/60 dark:bg-transparent dark:text-gold-300 dark:hover:border-gold-400 dark:hover:bg-gold-500/10',
  ghost:
    'text-primary-700 hover:bg-primary-50 dark:text-gold-300 dark:hover:bg-gold-500/10'
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base'
};

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className = ''
}: ButtonStyleProps = {}): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,box-shadow,background-color,border-color] hover:shadow-glow active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-gold-400 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transform-none',
    variants[variant],
    sizes[size],
    className
  ]
    .filter(Boolean)
    .join(' ');
}

type ButtonProps = ComponentProps<'button'> & Omit<ButtonStyleProps, 'className'>;

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({variant, size, className})}
      {...props}
    />
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'className'> &
  ButtonStyleProps & {
    children: ReactNode;
  };

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonStyles({variant, size, className})} {...props}>
      {children}
    </Link>
  );
}
