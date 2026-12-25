import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PurchaseButtonProps {
  label?: string;
  size?: 'default' | 'large';
  variant?: 'gold' | 'dark';
  onMissingCheckout: () => void;
  className?: string;
}

export function PurchaseButton({
  label = 'GET INSTANT ACCESS NOW',
  size = 'large',
  variant = 'gold',
  onMissingCheckout,
  className = '',
}: PurchaseButtonProps) {
  const baseClasses =
    'group inline-flex items-center justify-center gap-3 whitespace-nowrap shrink-0 font-display font-semibold uppercase tracking-[0.12em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B8A5C] focus-visible:ring-offset-2';

  const sizeClasses =
    size === 'large'
      ? 'w-full sm:w-auto min-h-[56px] px-8 sm:px-12 py-4 text-[15px] sm:text-[17px]'
      : 'min-h-[44px] px-6 py-2.5 text-[13px]';

  const variantClasses =
    variant === 'gold'
      ? 'bg-[#1F6F4A] text-white hover:bg-[#185A3B] active:bg-[#12472E] shadow-[0_12px_30px_-10px_rgba(31,111,74,0.65)] focus-visible:ring-offset-[#1A1612]'
      : 'bg-[#1F6F4A] text-white hover:bg-[#185A3B] active:bg-[#12472E] shadow-[0_10px_26px_-10px_rgba(31,111,74,0.45)] focus-visible:ring-offset-[#FAF7F2]';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (!SITE_CONFIG.checkoutUrl) {
      e.preventDefault();
      onMissingCheckout();
    }
  };

  if (SITE_CONFIG.checkoutUrl) {
    return (
      <a
        href={SITE_CONFIG.checkoutUrl}
        rel="noopener noreferrer"
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} cursor-pointer ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
}
