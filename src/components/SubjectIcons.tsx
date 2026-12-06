import React from 'react';
import { SubjectId } from '../types/curriculum';

interface SubjectIconProps {
  subjectId: SubjectId;
  className?: string;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({ subjectId, className = 'w-5 h-5' }) => {
  switch (subjectId) {
    case 'inkilap':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="stroke-current opacity-25" strokeWidth="1.5" />
          {/* Kalpaklı Atatürk silüet motifi */}
          <path
            d="M11 11.5C11.4 8.7 13.5 7 16.5 7C19.3 7 21 8.5 21.4 11.2L22.2 12.2C20.1 11.6 14 11.5 10.6 12.3L11 11.5Z"
            fill="currentColor"
          />
          <path
            d="M11.4 13.1C14.2 12.6 18.8 12.7 21.1 13.2L20.8 16.3C20.5 18.7 18.7 20.6 16.5 21.1L16.3 22.8L20.5 25H11.5L14.5 22.8L14.3 21.1C12.3 20.4 11.1 18.4 11.1 16.1L11.4 13.1Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path d="M13.2 15.2H15.2M17.2 15.2H19.1" stroke="var(--bg-surface)" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'matematik':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" className="stroke-current opacity-25" strokeWidth="1.5" />
          {/* + - x matematik sembolleri */}
          <path d="M9.5 8.5V13.5M7 11H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M19.5 11H24.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M7.5 19.5L11.5 23.5M11.5 19.5L7.5 23.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M19.5 20.2H24.5M19.5 23.2H24.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'fen':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(35 16 16)" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-35 16 16)" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
        </svg>
      );

    case 'turkce':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 8.5C6 7.4 6.9 6.5 8 6.5H14.5C15.3 6.5 16 7.2 16 8V24.5C16 23.7 15.1 23 14.1 23H8C6.9 23 6 22.1 6 21V8.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M26 8.5C26 7.4 25.1 6.5 24 6.5H17.5C16.7 6.5 16 7.2 16 8V24.5C16 23.7 16.9 23 17.9 23H24C25.1 23 26 22.1 26 21V8.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M9.5 11.5H13M9.5 15H13M19 11.5H22.5M19 15H22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'din':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M19.5 6.5C14.8 7 11.5 11.1 11.5 16C11.5 20.9 14.8 25 19.5 25.5C15.2 26.7 10.4 24.4 8.5 20.1C6.6 15.8 8.3 10.6 12.3 8C14.5 6.6 17.1 6.1 19.5 6.5Z"
            fill="currentColor"
          />
          <path
            d="M22.5 11.5L23.5 13.7L25.9 14L24.1 15.6L24.6 18L22.5 16.8L20.4 18L20.9 15.6L19.1 14L21.5 13.7L22.5 11.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'ingilizce':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="5" ry="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5.5 16H26.5M7.5 11H24.5M7.5 21H24.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
};
