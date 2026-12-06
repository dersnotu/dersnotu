import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, Check, Copy, Mail, User, X } from 'lucide-react';
import { ALL_UNITS } from '../data/curriculum';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const totalQuestions = ALL_UNITS.reduce((acc, u) => acc + u.questions.length, 0);
  const email = 'ahmetgullu0038@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="about-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/[0.04] dark:bg-black/20"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl liquid-glass-panel shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col"
          >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--glass-border-outer)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl accent-bg flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="about-modal-title"
                className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]"
              >
                Hakkımızda
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                dersnotu · 8. Sınıf LGS Hazırlık Platformu
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Hakkımızda penceresini kapat"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            <strong className="text-[var(--text-primary)]">dersnotu</strong>, 8. sınıf öğrencilerinin LGS
            sürecinde tüm derslere tek bir merkezden düzenli, sade ve etkileşimli biçimde çalışabilmesi için
            hazırlanmıştır. 6 ana derste toplam{' '}
            <strong className="text-[var(--text-primary)] tabular-nums">{ALL_UNITS.length} ünite</strong>, altın
            anahtar ipuçları, formül kartları, özel çizilmiş diyagramlar ve{' '}
            <strong className="text-[var(--text-primary)] tabular-nums">{totalQuestions} çözümlü soru</strong>{' '}
            içerir.
          </p>

          {/* Author & Contact Card */}
          <div className="rounded-2xl liquid-glass-subtle p-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl accent-soft-bg flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </span>
              <div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Hazırlayan &amp; Geliştirici
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  Ahmet Güllü
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold accent-text hover:underline"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>E-postayı Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Görüş, öneri ve hata bildirimlerin için yukarıdaki e-posta adresi üzerinden doğrudan iletişime
            geçebilirsin. Tüm çalışma notların ve test istatistiklerin yalnızca kendi cihazında saklanır.
          </p>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[var(--glass-border-outer)] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold accent-bg hover:opacity-95 transition-opacity"
          >
            Kapat
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
