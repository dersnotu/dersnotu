import React from 'react';
import { motion } from 'motion/react';

interface GlassSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel?: string;
  disabled?: boolean;
}

export const GlassSwitch: React.FC<GlassSwitchProps> = ({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        onChange(!checked);
      }}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-200 focus:outline-none accent-ring disabled:opacity-50 ${
        checked
          ? 'bg-slate-700/60 dark:bg-white/30 border-black/15 dark:border-white/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]'
          : 'bg-slate-300/65 dark:bg-white/15 border-black/10 dark:border-white/20'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
        className={`pointer-events-none block h-[18px] w-[18px] rounded-full bg-white shadow-sm ${
          checked ? 'ml-auto' : 'mr-auto'
        }`}
      />
    </button>
  );
};
