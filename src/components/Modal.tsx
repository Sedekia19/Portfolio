import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useModal } from '../hooks/useModal'
import { cn } from '../lib/utils'

interface ModalProps {
  title: string
  onClose: () => void
  children: ReactNode
  className?: string
  /** Visually hide the title (it is still announced to screen readers). */
  hideTitle?: boolean
}

/**
 * Accessible dialog: focus trap, Escape to close, scroll lock, focus restore.
 * Render it inside <AnimatePresence> for enter / exit animations.
 */
export function Modal({ title, onClose, children, className, hideTitle }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useModal(panelRef, true, onClose)

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-bg-alt shadow-2xl outline-none sm:rounded-3xl',
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
          <h2 id={titleId} className={cn('truncate font-display text-base font-semibold', hideTitle && 'sr-only')}>
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            data-autofocus
            className="ml-auto grid size-9 shrink-0 place-items-center rounded-full border border-line text-fg/80 transition-colors hover:border-lavender-400/60 hover:text-accent"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain">{children}</div>
      </motion.div>
    </div>,
    document.body,
  )
}
