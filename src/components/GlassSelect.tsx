import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';

export interface GlassSelectOption {
  value: string;
  label: string;
  subtitle?: string;
  meta?: string;
}

interface GlassSelectProps {
  id?: string;
  ariaLabel: string;
  value: string;
  options: GlassSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  maxListHeightClass?: string;
}

export const GlassSelect: React.FC<GlassSelectProps> = ({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  placeholder = 'Seçiniz...',
  maxListHeightClass = 'max-h-60',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? options[0],
    [options, value]
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const timer = window.setTimeout(() => {
      const selectedEl = listRef.current?.querySelector<HTMLElement>('[data-selected="true"]');
      selectedEl?.scrollIntoView({ block: 'nearest' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between gap-2 text-left border transition-colors ${
          isOpen
            ? 'liquid-glass-elevated border-[var(--accent)]/60 text-[var(--text-primary)]'
            : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]/45'
        }`}
      >
        <span className="min-w-0 flex-1 flex items-center gap-1.5">
          {selectedOption?.subtitle && (
            <span className="text-[11px] font-semibold accent-text shrink-0">
              {selectedOption.subtitle} ·
            </span>
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] ${
            isOpen ? 'rotate-180 accent-text' : 'text-[var(--text-secondary)]'
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-1.5 w-full rounded-2xl liquid-glass-elevated p-1.5">
              <div
                ref={listRef}
                className={`${maxListHeightClass} overflow-y-auto overflow-x-hidden space-y-0.5 pr-0.5`}
              >
                {options.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-selected={isSelected ? 'true' : 'false'}
                      onClick={() => {
                        onChange(opt.value);
                        setIsOpen(false);
                      }}
                      className={`w-full min-h-[38px] px-2.5 py-2 rounded-xl text-xs text-left flex items-center justify-between gap-2 transition-colors ${
                        isSelected
                          ? 'accent-bg font-semibold shadow-xs'
                          : 'text-[var(--text-primary)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      <span className="min-w-0 flex-1 space-y-0.5">
                        {opt.subtitle && (
                          <span
                            className={`block text-[10px] font-medium leading-tight ${
                              isSelected
                                ? 'opacity-85'
                                : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.subtitle}
                          </span>
                        )}
                        <span className="block leading-snug break-words">
                          {opt.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-1.5 shrink-0">
                        {opt.meta && (
                          <span
                            className={`text-[11px] tabular-nums ${
                              isSelected
                                ? 'opacity-85'
                                : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.meta}
                          </span>
                        )}
                        {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
