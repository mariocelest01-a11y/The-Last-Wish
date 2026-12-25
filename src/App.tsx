import { useState } from 'react';
import { Check, Headphones, BookOpen, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from './config/siteConfig';
import {
  HERO_CONTENT,
  OPENING_PARAGRAPHS,
  STORY_CHAPTERS,
  PRODUCT_ITEMS,
  OFFER_LIST,
  GUARANTEE_COPY,
  FAQ_ITEMS,
} from './content/storyContent';
import { EditorialImage } from './components/EditorialImage';
import { ProductMockup } from './components/ProductMockup';
import { PurchaseButton } from './components/PurchaseButton';
import { SectionDivider } from './components/SectionDivider';
import { FaqAccordion } from './components/FaqAccordion';
import { GuaranteeBadge } from './components/GuaranteeBadge';
import { ConfigNoticeModal } from './components/ConfigNoticeModal';

export default function App() {
  const [notice, setNotice] = useState<{ title: string; message: string } | null>(null);

  const handleMissingCheckout = () => {
    setNotice({
      title: 'Checkout Link Not Yet Configured',
      message:
        'Please set your live checkout URL in src/config/siteConfig.ts (checkoutUrl). Every purchase button on this page updates automatically from that single setting.',
    });
  };

  const handleLegalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string,
    placeholderNote: string
  ) => {
    if (!url) {
      e.preventDefault();
      setNotice({
        title: label,
        message: placeholderNote,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241F1A]">
      <main id="top">
        {/* HERO SECTION — Editorial personal letter opening, no price shown */}
        <section className="paper-grain border-b border-[#E5DEC9] bg-[#FDFBF7] pt-12 pb-16 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24">
          <div className="mx-auto max-w-[900px] px-5 sm:px-8 text-center">
            <p className="text-[12px] tracking-[0.22em] uppercase text-[#7A5E26]">
              {HERO_CONTENT.kicker}
            </p>

            <h1 className="mx-auto mt-6 max-w-[820px] text-balance font-display text-[34px] font-semibold leading-[1.14] tracking-[-0.01em] text-[#1A1612] sm:text-[46px] lg:text-[54px]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mx-auto mt-6 max-w-[660px] text-[17px] leading-[1.68] text-[#4E453C] sm:text-[19px]">
              {HERO_CONTENT.subtitle}
            </p>

            <SectionDivider className="mt-9 mb-10" />

            <div className="mx-auto max-w-[860px]">
              <EditorialImage
                src={SITE_CONFIG.images.heroManuscript}
                alt="Ancient leather-bound book and aged parchment manuscripts resting on dark weathered wood illuminated by candlelight"
                caption={HERO_CONTENT.caption}
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>

            <div className="mx-auto mt-8 flex flex-col items-center gap-4">
              <a
                href="#story"
                className="inline-flex min-h-[48px] items-center justify-center bg-[#1F6F4A] px-8 py-3 font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_-10px_rgba(31,111,74,0.45)] transition-all duration-200 hover:bg-[#185A3B] active:bg-[#12472E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B8A5C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                Begin Reading The Letter
              </a>
              <p className="max-w-[600px] text-[13px] italic leading-relaxed text-[#6B6156]">
                {HERO_CONTENT.narrativeNotice}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 1 — OPENING */}
        <article id="story" className="bg-[#FAF7F2]">
          <section className="mx-auto max-w-[690px] px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
            <p className="text-[12px] tracking-[0.22em] uppercase text-[#7A5E26]">
              Chapter I · Opening
            </p>
            <div className="editorial-prose mt-7">
              {OPENING_PARAGRAPHS.map((para, index) => (
                <p
                  key={para.slice(0, 24)}
                  className={
                    index === 1
                      ? 'editorial-dropcap'
                      : index === 0
                        ? 'font-display text-[24px] sm:text-[26px] italic text-[#1A1612]'
                        : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* SECTIONS 2–7 — LONG-FORM ADVERTORIAL CHAPTERS */}
          {STORY_CHAPTERS.map((chapter, chapterIndex) => {
            const isAlternatingSurface = chapterIndex % 2 === 0;
            return (
              <section
                key={chapter.id}
                id={chapter.id}
                className={
                  isAlternatingSurface
                    ? 'border-y border-[#E5DEC9] bg-[#F4EFE5]/70 py-16 sm:py-20'
                    : 'bg-[#FAF7F2] py-16 sm:py-20'
                }
              >
                <div className="mx-auto max-w-[690px] px-5 sm:px-8">
                  <header className="mb-9 text-center">
                    <p className="text-[12px] tracking-[0.22em] uppercase text-[#7A5E26]">
                      {chapter.romanIndex} · {chapter.label}
                    </p>
                    <h2 className="mx-auto mt-3 max-w-[620px] text-balance font-display text-[30px] font-semibold leading-[1.18] text-[#1A1612] sm:text-[38px]">
                      {chapter.title}
                    </h2>
                  </header>
                </div>

                {/* Wide photographic plates break gracefully beyond the prose measure */}
                {chapter.image && chapter.image.layout === 'wide' && (
                  <div className="mx-auto mb-10 max-w-[860px] px-5 sm:px-8">
                    <EditorialImage
                      src={SITE_CONFIG.images[chapter.image.key]}
                      alt={chapter.image.alt}
                      caption={chapter.image.caption}
                      aspectClass={chapter.image.aspectClass}
                    />
                  </div>
                )}

                {chapter.image && chapter.image.layout === 'inset' && (
                  <div className="mx-auto mb-10 max-w-[620px] px-5 sm:px-8">
                    <EditorialImage
                      src={SITE_CONFIG.images[chapter.image.key]}
                      alt={chapter.image.alt}
                      caption={chapter.image.caption}
                      aspectClass={chapter.image.aspectClass}
                    />
                  </div>
                )}

                <div className="mx-auto max-w-[690px] px-5 sm:px-8">
                  <div className="editorial-prose">
                    {chapter.paragraphs.map((paragraph, pIdx) => (
                      <div key={paragraph.slice(0, 28)}>
                        <p>{paragraph}</p>
                        {chapter.pullQuote && pIdx === 4 && (
                          <blockquote className="my-10 border-y border-[#CFC5B2] py-7 text-center">
                            <p className="font-display text-[23px] sm:text-[27px] font-medium italic leading-[1.38] text-[#1E1914] !mb-0">
                              {chapter.pullQuote}
                            </p>
                          </blockquote>
                        )}
                      </div>
                    ))}
                  </div>

                  {chapter.highlightBox && (
                    <aside className="mt-10 border border-[#D8CEBB] bg-[#FDFBF7] p-6 sm:p-8">
                      <p className="font-display text-[13px] font-semibold tracking-[0.2em] uppercase text-[#7A5E26]">
                        {chapter.highlightBox.title}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.78] text-[#4B4239]">
                        {chapter.highlightBox.text}
                      </p>
                    </aside>
                  )}

                  {/* End Chapter VII with the prominent unveiling of THE LAST WISH */}
                  {chapter.id === 'why-sharing' && (
                    <div className="mt-12 border border-[#C9A962]/40 bg-[#1A1612] px-6 py-12 text-center sm:px-10 sm:py-14 dark-grain">
                      <p className="text-[11px] tracking-[0.28em] uppercase text-[#C9A962]">
                        Introducing
                      </p>
                      <h3 className="mt-3 font-display text-[40px] sm:text-[56px] font-semibold leading-none tracking-[0.1em] text-[#FAF7F2]">
                        {SITE_CONFIG.brandName}
                      </h3>
                      <SectionDivider dark className="my-6" />
                      <p className="mx-auto max-w-[460px] text-[16px] leading-[1.72] text-[#D8CEBB]">
                        A 7-minute nightly audio collection and companion reading package
                        inspired by ancient spiritual wisdom, quiet reflection and
                        intentional living.
                      </p>
                      <div className="mt-8">
                        <a
                          href="#package"
                          className="inline-flex min-h-[48px] items-center justify-center bg-[#1F6F4A] px-8 py-3 font-display text-[14px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_26px_-10px_rgba(31,111,74,0.65)] transition-all duration-200 hover:bg-[#185A3B] active:bg-[#12472E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B8A5C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1612] whitespace-nowrap shrink-0"
                        >
                          See Everything Included
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </article>

        {/* SECTION 4 — PRODUCT PRESENTATION (Dark Editorial Showcase) */}
        <section
          id="package"
          className="dark-grain bg-[#1A1612] py-20 text-[#FAF7F2] sm:py-24 md:py-28"
        >
          <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
            <header className="mx-auto max-w-[780px] text-center">
              <p className="text-[12px] tracking-[0.24em] uppercase text-[#C9A962]">
                The Complete Digital Collection
              </p>
              <h2 className="mt-4 text-balance font-display text-[32px] font-semibold leading-[1.15] tracking-[0.04em] text-[#FAF7F2] sm:text-[42px] lg:text-[46px]">
                HERE’S EVERYTHING YOU’LL RECEIVE WHEN YOU GET THE LAST WISH
              </h2>
              <SectionDivider dark className="mt-7" />
              <p className="mx-auto mt-6 max-w-[600px] text-[16px] leading-[1.75] text-[#C8BFA9]">
                One thoughtfully assembled digital package bringing together the evening
                recordings and three companion resources you can explore at your own pace
                on any phone, tablet or computer.
              </p>
            </header>

            <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
              {PRODUCT_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col border border-[#C9A962]/25 bg-[#221D18] transition-colors duration-200 hover:border-[#C9A962]/55"
                >
                  <ProductMockup type={item.mockupType} />
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A962]">
                      {item.kicker}
                    </p>
                    <h3 className="mt-2.5 font-display text-[25px] sm:text-[27px] font-semibold leading-tight tracking-[0.03em] text-[#FAF7F2]">
                      {item.title}
                    </h3>
                    <p className="mt-4 flex-1 text-[15px] leading-[1.78] text-[#D2C9B6]">
                      {item.description}
                    </p>
                    <div className="mt-6 flex items-center gap-2 border-t border-[#C9A962]/15 pt-4 text-[12px] tracking-[0.14em] uppercase text-[#B8AE98]">
                      {item.mockupType === 'recordings' ? (
                        <Headphones className="h-3.5 w-3.5 text-[#C9A962]" />
                      ) : (
                        <BookOpen className="h-3.5 w-3.5 text-[#C9A962]" />
                      )}
                      <span>{item.meta}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — SPECIAL OFFER SECTION */}
        <section
          id="offer"
          className="border-b border-[#C9A962]/25 bg-[#15120E] py-20 text-[#FAF7F2] sm:py-24"
        >
          <div className="mx-auto max-w-[820px] px-5 sm:px-8">
            <div className="border border-[#C9A962]/45 bg-[#1D1814] px-6 py-12 text-center sm:px-12 sm:py-16 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]">
              <p className="text-[12px] tracking-[0.24em] uppercase text-[#C9A962]">
                South African Digital Edition
              </p>
              <h2 className="mx-auto mt-4 max-w-[650px] text-balance font-display text-[30px] font-semibold leading-[1.16] tracking-[0.03em] text-[#FAF7F2] sm:text-[42px]">
                YOUR COMPLETE THE LAST WISH EXPERIENCE IS WAITING FOR YOU
              </h2>

              <SectionDivider dark className="my-8" />

              {/* What's included summary */}
              <ul className="mx-auto max-w-[460px] space-y-3.5 text-left">
                {OFFER_LIST.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3.5 border-b border-[#C9A962]/15 pb-3.5 text-[16px] text-[#EDE6D6] last:border-b-0 last:pb-0"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#C9A962]"
                      strokeWidth={2.2}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {/* Prominent price display */}
              <div className="mt-10 border-y border-[#C9A962]/25 py-8">
                <p className="text-[11px] tracking-[0.26em] uppercase text-[#C8BFA9]">
                  Single Once-Off Payment
                </p>
                <div className="mt-2 font-display text-[68px] font-semibold leading-none tracking-tight text-[#DEC996] sm:text-[84px] tabular-nums">
                  {SITE_CONFIG.priceDisplay}
                </div>
                <p className="mt-3 font-display text-[15px] font-semibold tracking-[0.24em] uppercase text-[#FAF7F2]">
                  {SITE_CONFIG.paymentLabel}
                </p>
                <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.7] text-[#C8BFA9]">
                  Get access to the complete The Last Wish package for a single payment of
                  R147.
                </p>
              </div>

              <div className="mt-9 flex flex-col items-center">
                <PurchaseButton onMissingCheckout={handleMissingCheckout} />
                <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12px] tracking-[0.06em] text-[#B8AE98]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#C9A962]" />
                    Digital Download
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>No Monthly Subscription</span>
                  <span aria-hidden="true">·</span>
                  <span>South African Rand (ZAR)</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 — 30-DAY GUARANTEE SECTION (Toggleable via SITE_CONFIG.guaranteeActive) */}
        {SITE_CONFIG.guaranteeActive && (
          <section
            id="guarantee"
            className="paper-grain border-b border-[#E5DEC9] bg-[#F4EFE5] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-[900px] px-5 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-10 border border-[#D4C9B4] bg-[#FDFBF7] p-8 sm:p-12 md:grid-cols-[200px_1fr] md:gap-12">
                <GuaranteeBadge />

                <div className="text-center md:text-left">
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A5E26]">
                    Buyer Confidence
                  </p>
                  <h2 className="mt-2.5 text-balance font-display text-[28px] font-semibold leading-[1.18] tracking-[0.02em] text-[#1A1612] sm:text-[34px]">
                    {GUARANTEE_COPY.headline}
                  </h2>
                  <div className="mt-5 space-y-3.5 text-[16px] leading-[1.78] text-[#453D34]">
                    {GUARANTEE_COPY.paragraphs.map((p) => (
                      <p key={p.slice(0, 28)}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 7 — FAQ SECTION (Immediately visible, no delays) */}
        <section id="faq" className="bg-[#FAF7F2] py-20 sm:py-24">
          <div className="mx-auto max-w-[760px] px-5 sm:px-8">
            <header className="mb-12 text-center">
              <p className="text-[12px] tracking-[0.22em] uppercase text-[#7A5E26]">
                Questions &amp; Answers
              </p>
              <h2 className="mt-3 text-balance font-display text-[32px] font-semibold leading-[1.18] text-[#1A1612] sm:text-[42px]">
                Frequently Asked Questions
              </h2>
              <SectionDivider className="mt-6" />
            </header>

            <FaqAccordion items={FAQ_ITEMS} />

            {/* Quiet closing conversion prompt */}
            <div className="mt-16 border border-[#D8CEBB] bg-[#F4EFE5]/80 px-6 py-10 text-center sm:px-10">
              <p className="text-[12px] tracking-[0.22em] uppercase text-[#7A5E26]">
                Ready To Begin?
              </p>
              <h3 className="mt-2.5 text-balance font-display text-[28px] font-semibold leading-snug text-[#1A1612] sm:text-[34px]">
                Start Your 7-Minute Nightly Routine For R147 Once-Off
              </h3>
              <p className="mx-auto mt-3 max-w-[500px] text-[15px] leading-[1.72] text-[#4E453C]">
                Includes The Last Wish Recordings plus all three digital companion guides.
              </p>
              <div className="mt-7">
                <PurchaseButton
                  variant="dark"
                  onMissingCheckout={handleMissingCheckout}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8 — FOOTER (Editable placeholders only) */}
      <footer className="border-t border-[#C9A962]/20 bg-[#1A1612] py-14 text-[#C8BFA9]">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="font-display text-2xl font-semibold tracking-[0.12em] text-[#FAF7F2]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-3 max-w-[360px] text-[13px] leading-relaxed text-[#A89E89]">
                A digital audio collection and companion reading package exploring ancient
                spiritual symbolism and evening reflection. The story of Daniel Mokoena
                and Father Joseph is a fictionalised narrative. This product does not
                make medical, scientific or financial guarantees.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A962]">
                {SITE_CONFIG.support.label}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#D8CEBB]">
                {SITE_CONFIG.support.emailPlaceholder}
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#A89E89]">
                {SITE_CONFIG.support.hoursPlaceholder}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A962]">
                Legal Information
              </p>
              <ul className="mt-3 space-y-2.5 text-[13px]">
                {SITE_CONFIG.legalLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url || `#${link.id}`}
                      onClick={(e) =>
                        handleLegalClick(e, link.label, link.url, link.placeholderNote)
                      }
                      className="text-[#D8CEBB] transition-colors hover:text-[#DEC996]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#C9A962]/15 pt-7 text-[12px] text-[#9A907C] sm:flex-row">
            <p>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.copyrightOwnerPlaceholder}. All
              rights reserved.
            </p>
            <p>South Africa · ZAR Pricing</p>
          </div>
        </div>
      </footer>

      <ConfigNoticeModal
        isOpen={Boolean(notice)}
        title={notice?.title ?? ''}
        message={notice?.message ?? ''}
        onClose={() => setNotice(null)}
      />
    </div>
  );
}
