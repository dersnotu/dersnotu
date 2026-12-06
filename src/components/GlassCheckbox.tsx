import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';

interface GlassCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  boxPosition?: 'left' | 'right';
  className?: string;
}

export const GlassCheckbox: React.FC<GlassCheckboxProps> = ({
  checked,
  onChange,
  label,
  boxPosition = 'left',
  className,
}) => {
  const indicator = (
    <span
      aria-hidden="true"
      className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
        checked
          ? 'accent-bg border border-[var(--accent)] shadow-[0_4px_12px_-3px_var(--accent-glow)]'
          : 'liquid-glass-subtle border border-slate-400/40 dark:border-white/25'
      }`}
    >
      <AnimatePresence initial={false}>
        {checked && (
          <motion.span
            key="check-icon"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 480, damping: 24 }}
            className="flex items-center justify-center"
          >
            <Check className="w-3.5 h-3.5" strokeWidth={2.75} />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );

  const defaultLeftClass = `w-full flex items-center gap-2.5 px-2.5 py-1.5 min-h-[40px] rounded-xl text-xs text-left transition-colors border ${
    checked
      ? 'liquid-glass-subtle border-[var(--accent)]/45 text-[var(--text-primary)] font-semibold'
      : 'border-transparent text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:border-[var(--glass-border-outer)]'
  }`;

  const defaultRightClass =
    'w-full flex items-center justify-between gap-3 px-3 min-h-[42px] rounded-xl liquid-glass-subtle text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/45 transition-colors';

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={
        className ?? (boxPosition === 'right' ? defaultRightClass : defaultLeftClass)
      }
    >
      {boxPosition === 'left' && indicator}
      <span className="min-w-0 flex-1 text-left">{label}</span>
      {boxPosition === 'right' && indicator}
    </button>
  );
};
