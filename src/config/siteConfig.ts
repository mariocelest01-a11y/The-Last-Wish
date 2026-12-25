/**
 * Central site configuration for THE LAST WISH.
 * Edit the values below from this single file before publishing your page.
 */
export const SITE_CONFIG = {
  brandName: 'THE LAST WISH',
  brandWordmark: 'The Last Wish',
  market: 'South Africa',
  currencySymbol: 'R',
  priceAmount: 147,
  priceDisplay: 'R147',
  paymentLabel: 'ONE-TIME PAYMENT',

  /**
   * Central checkout redirect URL.
   * Replace the empty string with your live payment gateway / checkout link
   * (for example, PayFast, Yoco, Peach Payments, or your hosted checkout page).
   * When left empty, clicking any purchase button opens a helpful inline
   * notice explaining that the checkout URL has not yet been configured.
   */
  checkoutUrl: 'https://checkout.escalepay.com/7996445',

  /**
   * Guarantee visibility toggle.
   * IMPORTANT: Only keep this set to `true` once you have confirmed that your
   * checkout provider and published refund policy support a 30-day guarantee.
   */
  guaranteeActive: true,
  guaranteeDays: 30,

  /**
   * Editable footer contact & legal placeholders.
   * Replace these with your verified support details and live policy URLs.
   */
  support: {
    label: 'Customer Support',
    emailPlaceholder: '[Add your support email address]',
    hoursPlaceholder: '[Add support hours, e.g. Mon–Fri, 08:00–17:00 SAST]',
    url: '',
  },

  legalLinks: [
    {
      id: 'privacy',
      label: 'Privacy Policy',
      url: '', // Replace with your Privacy Policy URL
      placeholderNote: 'Privacy Policy URL placeholder — update in src/config/siteConfig.ts before publishing.',
    },
    {
      id: 'terms',
      label: 'Terms & Conditions',
      url: '', // Replace with your Terms & Conditions URL
      placeholderNote: 'Terms & Conditions URL placeholder — update in src/config/siteConfig.ts before publishing.',
    },
    {
      id: 'refund',
      label: 'Refund Policy',
      url: '', // Replace with your Refund Policy URL
      placeholderNote: 'Refund Policy URL placeholder — update in src/config/siteConfig.ts before publishing.',
    },
  ],

  copyrightYear: 2026,
  copyrightOwnerPlaceholder: 'THE LAST WISH',

  /**
   * Verified editorial imagery assets generated for this page.
   */
  images: {
    heroManuscript: '/src/assets/images/hero_ancient_manuscript_1798154118629.jpg',
    churchInterior: '/src/assets/images/story_church_interior_1798154118096.jpg',
    vaticanArchives: '/src/assets/images/story_vatican_archives_1798154119347.jpg',
    pinealPlate: '/src/assets/images/story_pineal_editorial_1798154117878.jpg',
    listeningRoom: '/src/assets/images/story_listening_dark_room_1798154118356.jpg',
    nighttimeSanctuary: '/src/assets/images/story_nighttime_sanctuary_1798154118666.jpg',
  },
} as const;
