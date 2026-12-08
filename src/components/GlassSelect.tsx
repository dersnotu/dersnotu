import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  compact?: boolean;
  floating?: boolean;
  minMenuWidth?: number;
  triggerClassName?: string;
}

export const GlassSelect: React.FC<GlassSelectProps> = ({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  placeholder = 'Seçiniz...',
  maxListHeightClass = 'max-h-60',
  compact = false,
  floating = false,
  minMenuWidth,
  triggerClassName = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [floatingPos, setFloatingPos] = useState<{
    top: number;
    left: number;
    width: number;
    openUpward: boolean;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const portalMenuRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? options[0],
    [options, value]
  );

  const updateFloatingPosition = useCallback(() => {
    if (!floating || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const width = Math.max(rect.width, minMenuWidth ?? 0);
    const left = Math.max(8, Math.min(rect.left, vw - width - 8));
    const spaceBelow = vh - rect.bottom;
    const openUpward = spaceBelow < 220 && rect.top > spaceBelow;
    const top = openUpward ? Math.max(8, rect.top - 6) : Math.min(vh - 16, rect.bottom + 6);
    setFloatingPos({ top, left, width, openUpward });
  }, [floating, minMenuWidth]);

  useEffect(() => {
    if (!isOpen) return;

    if (floating) {
      updateFloatingPosition();
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inTrigger = containerRef.current?.contains(target);
      const inPortal = portalMenuRef.current?.contains(target);
      if (!inTrigger && !inPortal) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleReposition = () => {
      if (floating) updateFloatingPosition();
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    if (floating) {
      window.addEventListener('resize', handleReposition, { passive: true });
      window.addEventListener('scroll', handleReposition, { passive: true, capture: true });
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      if (floating) {
        window.removeEventListener('resize', handleReposition);
        window.removeEventListener('scroll', handleReposition, true);
      }
    };
  }, [isOpen, floating, updateFloatingPosition]);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const timer = window.setTimeout(() => {
      const selectedEl = listRef.current?.querySelector<HTMLElement>('[data-selected="true"]');
      selectedEl?.scrollIntoView({ block: 'nearest' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const menuListContent = (
    <div className="w-full rounded-2xl liquid-glass-elevated p-1.5 shadow-xl bg-white/94 dark:bg-[#0c1222]/96 border border-[var(--glass-border)]">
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
              className={`w-full ${
                compact ? 'min-h-[34px] px-2.5 py-1.5' : 'min-h-[38px] px-2.5 py-2'
              } rounded-xl text-xs text-left flex items-center justify-between gap-2 transition-colors ${
                isSelected
                  ? 'accent-bg font-semibold shadow-xs'
                  : 'text-[var(--text-primary)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
              }`}
            >
              <span className="min-w-0 flex-1 space-y-0.5">
                {opt.subtitle && (
                  <span
                    className={`block text-[10px] font-medium leading-tight ${
                      isSelected ? 'opacity-85' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {opt.subtitle}
                  </span>
                )}
                <span className="block leading-snug break-words">{opt.label}</span>
              </span>

              <span className="flex items-center gap-1.5 shrink-0">
                {opt.meta && (
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'opacity-85' : 'text-[var(--text-secondary)]'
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
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        onClick={() => {
          if (!isOpen && floating) {
            updateFloatingPosition();
          }
          setIsOpen((prev) => !prev);
        }}
        className={`w-full ${
          compact ? 'min-h-[36px] px-2.5 py-1.5 text-[11px]' : 'min-h-[42px] px-3 py-2 text-xs'
        } rounded-xl font-medium flex items-center justify-between gap-1.5 text-left border transition-colors ${
          isOpen
            ? 'liquid-glass-elevated border-[var(--accent)]/60 text-[var(--text-primary)]'
            : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]/45'
        } ${triggerClassName}`}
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
          className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] ${
            isOpen ? 'rotate-180 accent-text' : 'text-[var(--text-secondary)]'
          }`}
        />
      </button>

      {!floating && (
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
              <div className="mt-1.5">{menuListContent}</div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {floating &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && floatingPos && (
              <motion.div
                ref={portalMenuRef}
                id={listboxId}
                role="listbox"
                aria-label={ariaLabel}
                initial={{ opacity: 0, scale: 0.98, y: floatingPos.openUpward ? 6 : -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: floatingPos.openUpward ? 6 : -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'fixed',
                  top: floatingPos.top,
                  left: floatingPos.left,
                  width: floatingPos.width,
                  transform: floatingPos.openUpward ? 'translateY(-100%)' : undefined,
                  zIndex: 90,
                }}
              >
                {menuListContent}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
