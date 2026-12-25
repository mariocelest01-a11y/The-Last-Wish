export interface StoryChapter {
  id: string;
  romanIndex: string;
  label: string;
  title: string;
  paragraphs: string[];
  pullQuote?: string;
  image?: {
    key: 'churchInterior' | 'vaticanArchives' | 'pinealPlate' | 'listeningRoom' | 'nighttimeSanctuary';
    alt: string;
    caption: string;
    aspectClass: string;
    layout: 'wide' | 'inset';
  };
  highlightBox?: {
    title: string;
    text: string;
  };
}

export interface ProductItem {
  id: string;
  mockupType: 'recordings' | 'guide' | 'pineal' | 'scripts';
  kicker: string;
  title: string;
  description: string;
  meta: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_CONTENT = {
  kicker: 'A Personal Letter · Spiritual Reflection',
  headline:
    'I Want To Share The Lost Biblical Secret That Changed The Way I Think About Wealth, Abundance And Life…',
  subtitle:
    'Read This Personal Story About An Ancient Spiritual Mystery, A Forgotten Biblical Clue And A 7-Minute Nightly Audio Experience.',
  caption: 'Fig. I — Aged leather-bound scripture and archival manuscripts photographed by candlelight.',
  narrativeNotice:
    'Editor’s note: The story of Daniel Mokoena and Father Joseph below is a fictionalised narrative written to explore timeless spiritual symbolism, contemplative traditions and evening reflection.',
};

export const OPENING_PARAGRAPHS = [
  'Dear friend,',
  'As I write this letter, I realise that there are some things in life we only begin to understand after many years.',
  'Some lessons come through experience. Others come through unexpected conversations, unusual discoveries and questions that stay with us long after the moment has passed.',
  'For years, I kept a particular story to myself.',
  'It began with a conversation that I never expected to have — one that introduced me to an intriguing connection between ancient biblical teachings, the human mind and the mysterious pineal gland.',
  'At the time, I was searching for answers.',
  'I wanted a different life for myself and my family. I wanted more peace, more freedom and the opportunity to experience life without constantly worrying about what tomorrow might bring.',
  'Like many people, I had heard countless suggestions about wealth, success and the power of positive thinking.',
  'But this was something I had never encountered before.',
  'It was a different perspective on abundance, spirituality and the role our minds may play in the way we experience life.',
  'And it all began with a man named Father Joseph…',
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'unexpected-encounter',
    romanIndex: 'Chapter II',
    label: 'The Unexpected Encounter',
    title: 'A Quiet Chapel Afternoon And An Unusual Question',
    image: {
      key: 'churchInterior',
      alt: 'Quiet historic stone church interior illuminated by late afternoon sunlight through leaded windows',
      caption: 'Fig. II — Late afternoon light moving across worn timber pews inside a quiet stone chapel.',
      aspectClass: 'aspect-[16/9]',
      layout: 'wide',
    },
    paragraphs: [
      'My name is Daniel Mokoena — Danny, as everyone in my neighbourhood calls me — and for most of my adult life, I was not the sort of man who easily slowed down.',
      'Like so many South Africans carrying the quiet weight of responsibilities, I woke early, checked my phone before my feet touched the floor, and spent my days balancing bills, family expectations and the nagging sense that life was moving faster than my plans.',
      'I worked hard. I prayed sincerely. I had read the usual books on motivation and financial discipline, yet every month still felt like a careful calculation between what was coming in and what needed to go out.',
      'One late Friday afternoon, during a brief rain shower outside Johannesburg, I stepped into an old stone church to wait for the weather to clear.',
      'Inside, the silence felt different from the rush beyond the heavy timber doors. Dust drifted through narrow ribbons of amber light. Near the front pews sat an elderly priest with silver-rimmed glasses and an open leather notebook resting on his knees.',
      'His name was Father Joseph.',
      'When I sat down a few rows back, Father Joseph did not look up right away. Only after a long, calm pause did the older man close his notebook and ask me a question that stayed with me for years.',
      '“Tell me, Danny,” Father Joseph said softly, once we had exchanged names. “When you worry about tomorrow, where do you think that noise actually lives?”',
      'I smiled politely. “In my bank statement, Father.”',
      'Father Joseph chuckled gently. “That is where the numbers sit. The fear, the restlessness — that lives somewhere much quieter. And for centuries, wise men tried to understand how to bring stillness back to that place.”',
      'For the next forty minutes, while the rain softened against the stained glass, Father Joseph spoke to me about old manuscripts, forgotten hymns and the quiet rituals people once practised before sleep.',
      'It was the first time I had ever heard someone link ancient biblical language to inner calm, awareness and the way we perceive opportunity.',
    ],
    pullQuote:
      '“Most people rush through their days shouting at the future, never realising the oldest traditions taught us how to listen in the quiet.”',
  },
  {
    id: 'vatican-discovery',
    romanIndex: 'Chapter III',
    label: 'The Vatican Discovery',
    title: 'Pages Kept Out Of Ordinary Sunday Sermons',
    image: {
      key: 'vaticanArchives',
      alt: 'Historic manuscript library with tall dark oak bookshelves, rolled parchment scrolls, and antique brass magnifying glass',
      caption: 'Fig. III — Archival folios, parchment scrolls and handwritten notes reminiscent of historic monastic libraries.',
      aspectClass: 'aspect-[4/3]',
      layout: 'inset',
    },
    paragraphs: [
      'Before Father Joseph retired to a quiet parish, he had spent decades as a student of church history and early sacred literature.',
      'He told me stories from the years he had spent studying historical archives in Europe — including the vast collections associated with the Vatican Library and old monastic reading rooms.',
      'He was careful never to turn history into superstition. Instead, he spoke like a man who loved reading between the lines of what had survived across generations.',
      '“You see, Danny,” Father Joseph explained, tapping the worn edge of his notebook, “modern readers often skim past the most symbolic passages in Scripture. We read them quickly, under bright lights, while our minds are already halfway to the next errand.”',
      'He reminded me of verses that spoke of stillness, watchfulness and the “single eye” — imagery that scholars, mystics and philosophers have debated for centuries.',
      'In the margins of older commentaries, Father Joseph had noticed a recurring theme: ancient writers frequently connected quiet evening devotion with clarity of thought, humility and gratitude.',
      'Long before electric bulbs, notifications and twenty-four-hour news cycles, the end of the day was treated as sacred ground.',
      'People gathered around soft light. They lowered their voices. They listened to slow cadences, resonant tones and simple spoken words meant to guide the restless mind away from scarcity and toward steadiness.',
      'As Father Joseph turned the pages of his journal, I felt an unexpected spark of curiosity. Nothing he shared sounded loud or boastful. It felt older, wiser and strangely familiar — as though a forgotten truth had been sitting patiently beneath the noise of modern life.',
    ],
  },
  {
    id: 'pineal-gland',
    romanIndex: 'Chapter IV',
    label: 'The Pineal Gland And The Third Eye',
    title: 'An Ancient Symbol Sitting At The Centre Of The Mind',
    image: {
      key: 'pinealPlate',
      alt: 'Refined antique anatomical plate etching of a human cranial profile with a delicate gold circle highlighting the pineal gland region',
      caption: 'Fig. IV — Archival-style plate illustrating the symbolic placement of the pineal gland near the centre of the brain.',
      aspectClass: 'aspect-[4/3]',
      layout: 'inset',
    },
    paragraphs: [
      'At one point in our conversation, Father Joseph paused and sketched a small shape in the corner of his page — something resembling a tiny pinecone.',
      '“Have you ever heard of the pineal gland?” he asked me.',
      'I shook my head. “Only vaguely, Father. Something to do with sleep, isn’t it?”',
      '“Biologically, yes — it plays a part in the body’s natural rhythm between light and darkness,” Father Joseph nodded. “Yet across many ancient cultures, that tiny shape also carried deep spiritual symbolism.”',
      'He spoke to me about how art historians and contemplative writers often noticed pinecone motifs carved into old courtyards, staffs and sacred architecture — including motifs admired by pilgrims in Rome and across the Mediterranean.',
      'In Eastern contemplative traditions, the centre of the forehead was poetically referred to as the “Third Eye” — not a literal organ that predicts the future, but a timeless metaphor for inner perception, discernment and quiet wisdom.',
      'And in Scripture, phrases about keeping the eye single and filling the inner life with light invited us to examine what we dwell upon each day.',
      'Father Joseph was quick to ground the idea in everyday reality: “A symbol does not do the work for you, Danny. Understanding it simply reminds us to pay attention to what shapes our focus, our habits and our peace of mind.”',
      'Still, I found myself captivated. The notion that a quiet nightly moment could echo centuries of spiritual symbolism — rather than chasing another frantic hustle — felt deeply refreshing to me.',
    ],
    highlightBox: {
      title: 'A Note On Spiritual Symbolism',
      text: 'Throughout history, the pineal gland and the “Third Eye” have served as poetic symbols of reflection, discernment and inner stillness in various spiritual traditions. They are explored in The Last Wish purely as contemplative and educational themes — never as medical claims or guarantees of physical or financial outcomes.',
    },
  },
  {
    id: 'power-of-sound',
    romanIndex: 'Chapter V',
    label: 'The Power Of Sound',
    title: 'Why Human Beings Have Always Turned To Quiet Rhythm After Dark',
    image: {
      key: 'listeningRoom',
      alt: 'South African man seated calmly beside a bedroom window at night wearing matte-black headphones with eyes closed in peaceful reflection',
      caption: 'Fig. V — Stepping away from bright screens for a few unhurried minutes of quiet evening listening.',
      aspectClass: 'aspect-[16/9]',
      layout: 'wide',
    },
    paragraphs: [
      'Before I stood up to leave the church, Father Joseph shared one more observation — and this one felt remarkably simple.',
      '“You do not have to climb a mountain to find silence,” he told me. “Sometimes, all a tired person needs is a gentle sound that gives the mind permission to rest.”',
      'Think about how deeply sound shapes your ordinary life.',
      'A single hymn sung in a crowded hall can steady a room full of grieving hearts. The steady rhythm of rain on a corrugated iron roof in Pretoria or Durban can soften a long day’s tension in minutes. A lullaby hushes a restless child without a single complicated instruction.',
      'Across centuries, monks, storytellers and elders understood that slow, unhurried audio creates a deliberate boundary between the demands of daylight and the quiet restoration of evening.',
      'It is not magic. It does not rewrite the rules of mathematics or deposit rands into your account while you sleep.',
      'What a calm, intentional listening ritual can do is change the atmosphere of your final waking minutes — replacing frantic scrolling, comparison and worry with steadiness, gratitude and clearer reflection.',
      'As I walked back out into the cool evening air, the rain had cleared. The street looked the same, the traffic was just as impatient, and my responsibilities were still waiting on Monday morning.',
      'Yet something inside my perspective had already begun to shift.',
    ],
    pullQuote:
      '“When you change the atmosphere of the last seven minutes before sleep, you change the tone of the questions you carry into the morning.”',
  },
  {
    id: 'first-experience',
    romanIndex: 'Chapter VI',
    label: 'The Recordings That Changed Everything',
    title: 'Seven Unhurried Minutes Before The Lights Go Out',
    image: {
      key: 'nighttimeSanctuary',
      alt: 'Peaceful nighttime bedside table with warm amber lamp light, matte-black headphones resting on a closed cloth-bound journal and a ceramic cup of rooibos tea',
      caption: 'Fig. VI — A simple, screen-free bedtime corner: low warm light, quiet headphones and a few minutes reserved for reflection.',
      aspectClass: 'aspect-[16/9]',
      layout: 'wide',
    },
    paragraphs: [
      'A week later, I returned to the parish office with a simple thank-you and a pair of inexpensive earphones tucked into my jacket pocket.',
      'Father Joseph smiled and handed me a small handwritten note listing a handful of traditional themes and quiet audio passages he had gathered for evening contemplation.',
      'That night, instead of lying awake scrolling through bad news until midnight, I brewed a cup of rooibos, dimmed my bedside lamp and slipped on my headphones.',
      'I set aside just seven minutes.',
      'There were no complicated rules. No strange chants to memorise. No pressure to force my thoughts into perfection.',
      'At first, my mind wandered — back to an invoice I needed to follow up on, an unexpected expense at home, a conversation from earlier that week. Then, gradually, the gentle pace of the recording gave me something steadier to follow.',
      'When the seven minutes ended, the room felt remarkably quiet.',
      'I slept deeply that night. And more importantly, when I woke the next morning, I noticed I was approaching my work with less panic and far greater clarity.',
      'Over the weeks that followed, I turned those seven evening minutes into a habit — alongside honest journalling, better bedtime routines and more deliberate decisions about my time and money.',
      'Life did not become effortless overnight. Real life rarely does. Yet I stopped feeling like a passenger dragged along by stress, and began meeting each new day grounded, attentive and open to better opportunities.',
    ],
  },
  {
    id: 'why-sharing',
    romanIndex: 'Chapter VII',
    label: 'Why I’m Sharing This With You',
    title: 'An Invitation To Pause, Listen And Reflect',
    paragraphs: [
      'If you have read this far, chances are you know what it feels like to carry too much noise inside your own head.',
      'We live in a fast, demanding time. Between the cost of living, endless headlines and the quiet pressure to keep smiling for the people who count on us, very few South Africans ever get a genuine moment to exhale.',
      'I am not sharing my story to promise you overnight riches, hidden shortcuts or effortless miracles. Honest people deserve better than empty slogans.',
      'I am sharing it with you because the heart of what I discovered rings true for anyone seeking a calmer, more intentional way to live.',
      'What if you gave yourself seven quiet minutes each evening — away from the noise, grounded in timeless spiritual symbolism, thoughtful reflection and purposeful audio?',
      'That is the exact experience I wanted to help bring together in one thoughtfully curated digital collection.',
      'Created for curious, reflective readers who appreciate ancient wisdom paired with a practical, modern nightly routine, I am honoured to introduce you to…',
    ],
  },
];

export const PRODUCT_ITEMS: ProductItem[] = [
  {
    id: 'main-recordings',
    mockupType: 'recordings',
    kicker: 'Main Product · Audio Collection',
    title: 'THE LAST WISH RECORDINGS',
    description:
      'A collection of specially arranged audio recordings inspired by ancient spiritual traditions and the symbolism of the pineal gland. Recommended listening routine: approximately 7 minutes each evening.',
    meta: 'Digital Audio · Instant Access',
  },
  {
    id: 'bonus-guide',
    mockupType: 'guide',
    kicker: 'Bonus 1 · Companion Guide',
    title: 'THE LAST WISH GUIDE',
    description:
      'A companion guide with instructions for getting started, creating a nightly listening routine and making the experience part of everyday life.',
    meta: 'Digital Guide · Step-by-Step',
  },
  {
    id: 'bonus-pineal',
    mockupType: 'pineal',
    kicker: 'Bonus 2 · Educational Resource',
    title: 'THE PINEAL GLAND DECALCIFICATION PLAN',
    description:
      'An educational guide exploring the pineal gland, its symbolism in different spiritual traditions and general information about sleep, healthy habits and wellbeing.',
    meta: 'Educational Reading · Wellbeing',
  },
  {
    id: 'bonus-scripts',
    mockupType: 'scripts',
    kicker: 'Bonus 3 · Reflection Prompts',
    title: 'THE WEALTH SCRIPTS',
    description:
      'A collection of positive statements and reflection prompts designed to encourage a more intentional approach to money, opportunities and financial goals.',
    meta: 'Digital Booklet · Mindset & Goals',
  },
];

export const OFFER_LIST = [
  'The Last Wish Recordings',
  'The Last Wish Guide',
  'The Pineal Gland Decalcification Plan',
  'The Wealth Scripts',
];

export const GUARANTEE_COPY = {
  headline: 'YOUR PURCHASE IS PROTECTED BY OUR 30-DAY MONEY-BACK GUARANTEE!',
  paragraphs: [
    'We want you to feel confident when accessing The Last Wish.',
    'That’s why your purchase comes with a 30-day money-back guarantee.',
    'You’ll have 30 days from the date of purchase to explore the recordings and all the additional resources included in your package.',
    'If you’re not satisfied with your purchase, you can request a refund within the 30-day guarantee period, subject to the applicable refund terms and conditions.',
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-it',
    question: 'What exactly is The Last Wish?',
    answer:
      'The Last Wish is a digital audio collection and companion reading package inspired by ancient spiritual traditions, historical symbolism around the pineal gland, and calm evening reflection. It is designed to help you create a peaceful 7-minute nightly routine — it is not a medical programme or a get-rich-quick promise.',
  },
  {
    id: 'previous-experience',
    question: 'Do I need previous experience?',
    answer:
      'Not at all. Whether you already enjoy quiet evening prayer, meditation, journalling or are completely new to contemplative routines, The Last Wish Guide walks you through how to begin in simple, practical language.',
  },
  {
    id: 'time-needed',
    question: 'How much time do I need each day?',
    answer:
      'The recommended listening routine takes approximately 7 minutes each evening. You are welcome to spend a few extra minutes with the companion guides or reflection prompts whenever it suits your schedule.',
  },
  {
    id: 'whats-included',
    question: 'What is included in the package?',
    answer:
      'Your single purchase includes all four digital items: The Last Wish Recordings (main audio collection), Bonus 1: The Last Wish Guide, Bonus 2: The Pineal Gland Decalcification Plan (educational wellbeing guide), and Bonus 3: The Wealth Scripts (reflection prompts and statements).',
  },
  {
    id: 'special-equipment',
    question: 'Do I need special equipment?',
    answer:
      'No special equipment is needed. You can listen on your smartphone, tablet or laptop using ordinary everyday earphones or headphones in a quiet room.',
  },
  {
    id: 'cost',
    question: 'How much does The Last Wish cost?',
    answer:
      'The complete package is priced at R147 (South African Rand) as a once-off payment.',
  },
  {
    id: 'subscription',
    question: 'Is this a monthly subscription?',
    answer:
      'No. There are no recurring monthly fees, hidden renewals or membership charges. You pay R147 once for the complete digital package.',
  },
  {
    id: 'how-to-access',
    question: 'How do I access my purchase?',
    answer:
      'This is a digital product with no physical parcel to wait for. Once your payment is completed through the configured checkout page, you will receive instructions to access and download your recordings and digital guides.',
  },
  {
    id: 'guarantee',
    question: 'Is there a money-back guarantee?',
    answer:
      'Where enabled by the seller and supported by the published Refund Policy, purchases are covered by a 30-day money-back guarantee from the date of purchase. Please review the Refund Policy linked in the footer for the exact request process and applicable terms.',
  },
];
