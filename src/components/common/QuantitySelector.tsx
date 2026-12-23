import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  compact?: boolean;
  className?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  compact = false,
  className = '',
}: QuantitySelectorProps) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  if (compact) {
    return (
      <div
        className={`inline-flex items-center border border-[#E5E5E5] bg-white h-8 ${className}`}
      >
        <button
          type="button"
          onClick={dec}
          aria-label="Decrease quantity"
          className="w-7 h-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
        >
          <Minus className="w-3 h-3" strokeWidth={1.8} />
        </button>
        <span className="w-6 text-center text-xs font-medium tabular-nums select-none">
          {value}
        </span>
        <button
          type="button"
          onClick={inc}
          aria-label="Increase quantity"
          className="w-7 h-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
        >
          <Plus className="w-3 h-3" strokeWidth={1.8} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center border border-[#D4D4D4] bg-white h-12 ${className}`}
    >
      <button
        type="button"
        onClick={dec}
        aria-label="Decrease quantity"
        className="w-11 h-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
      >
        <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
      </button>
      <span className="w-10 text-center text-base font-medium tabular-nums select-none">
        {value}
      </span>
      <button
        type="button"
        onClick={inc}
        aria-label="Increase quantity"
        className="w-11 h-full flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
}