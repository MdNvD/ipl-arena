import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface CompactSelectOption {
  value: string;
  label: string;
  shortLabel?: string;
}

interface CompactSelectProps {
  value: string;
  options: CompactSelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  align?: 'left' | 'right';
}

export const CompactSelect: React.FC<CompactSelectProps> = ({
  value,
  options,
  onChange,
  ariaLabel,
  align = 'left',
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  return (
    <div ref={rootRef} className="relative min-w-0 w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full min-w-0 items-center justify-between gap-1.5 rounded-xl border bg-[#080B14] px-3 py-2.5 text-left text-xs font-medium text-white outline-none transition sm:px-3.5 sm:text-sm ${
          open ? 'border-[#00D4FF]/60 ring-1 ring-[#00D4FF]/25' : 'border-white/10 hover:border-white/25'
        }`}
      >
        <span className="min-w-0 truncate sm:hidden">{selected?.shortLabel ?? selected?.label}</span>
        <span className="hidden min-w-0 truncate sm:inline">{selected?.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#9CA3AF] transition-transform duration-200 sm:h-4 sm:w-4 ${
            open ? 'rotate-180 text-[#00D4FF]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`no-scrollbar absolute top-full z-40 mt-1.5 max-h-60 w-[min(250px,calc(100vw-2.5rem))] overflow-y-auto rounded-xl border border-white/15 bg-[#0D1322]/98 p-1 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:w-full sm:min-w-full ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((option) => {
            const isActive = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition sm:px-3 sm:text-sm ${
                    isActive
                      ? 'bg-[#00D4FF]/15 font-semibold text-[#00D4FF]'
                      : 'text-[#E5E7EB] hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <span className="min-w-0 truncate">{option.label}</span>
                  {isActive && <Check className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
