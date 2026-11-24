import { cn } from './utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none ' +
  'transition-all duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-60 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-lg shadow-lavender-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-lavender-500/35 active:translate-y-0',
  secondary:
    'glass text-fg hover:-translate-y-0.5 hover:border-lavender-400/60 hover:text-accent hover:shadow-lg hover:shadow-lavender-500/10 active:translate-y-0',
  ghost: 'text-fg hover:bg-lavender-500/10 hover:text-accent',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm sm:text-[0.95rem]',
  lg: 'h-12 px-6 text-[0.95rem] sm:text-base',
}

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string): string {
  return cn(base, variants[variant], sizes[size], className)
}

/** Small rounded tag used for skills, technologies and categories. */
export const chipClass =
  'inline-flex items-center gap-1.5 rounded-full border border-line bg-chip px-3 py-1 text-xs font-medium text-fg/85 sm:text-[0.8rem]'

/** Standard glass card surface. */
export const cardClass = 'glass rounded-3xl shadow-[0_1px_0_0_rgb(255_255_255/0.05)_inset,0_20px_40px_-24px_rgb(15_23_42/0.25)]'
