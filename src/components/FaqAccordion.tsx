import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../content/storyContent';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#D8CEBB] border-y border-[#D8CEBB]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors duration-200">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-trigger-${item.id}`}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 sm:py-6 text-left transition-colors duration-200 hover:text-[#7A5E26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3C] focus-visible:ring-inset"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-sm font-medium tracking-[0.08em] text-[#9A7B3C] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span className="font-display text-[21px] sm:text-[23px] font-semibold leading-snug text-[#1E1914]">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#7A5E26] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.6}
              />
            </button>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${item.id}`}
              className={isOpen ? 'block pb-6 pl-9 sm:pl-10 pr-4 sm:pr-8' : 'hidden'}
            >
              <p className="text-[16px] leading-[1.78] text-[#4B4239]">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
