// The words most likely to change. Short lines tied to one drawing are in src/app/page.tsx.
export const email = 'manar@elgamil.dev'

export const help = [
  { tab: 'By hand', title: 'Doing it all by hand?', text: "I'll make it run on its own." },
  { tab: 'Not talking', title: 'Tools that never talk?', text: "I'll introduce them." },
  { tab: 'An idea', title: 'An idea, and nobody to build it?', text: "Let's grow it together." },
]

export const work = {
  arca: { who: 'Arca Platforms, since 2026.', text: 'Python, Azure, TimescaleDB, Docker' },
  suqya: {
    who: 'Suqya, my own app',
    text: 'for memorizing the Quran. Next.js, Supabase',
    link: { href: 'https://suqya.app', label: 'Visit suqya.app' },
  },
  pivotal: {
    who: 'Pivotal Growth, with VMG and Knorket, 2025.',
    text: 'I built the last step: each report becomes a PDF, gets saved, and reaches the right person.',
    link: {
      href: 'https://www.newswire.ca/news-releases/pivotal-growth-inc-launches-enhanced-ai-enabled-leadership-intelligence-to-transform-talent-decisions-and-accelerate-leadership-development-807281852.html',
      label: 'Read the press release',
    },
  },
  allswater: { who: 'Allswater, with VMG.', text: 'AWS Lambda, DynamoDB, Azure' },
}

// Quran text is copied from alquran.cloud (Uthmani). Please do not retype it by hand.
export const success = 'وَمَا تَوْفِيقِىٓ إِلَّا بِٱللَّهِ'
export const verses = [
  {
    when: 'When something feels bigger than me',
    arabic: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    english: 'So with hardship comes ease',
    source: 'Quran 94:5',
  },
  {
    when: 'When I have decided, and it is time to begin',
    arabic: 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى ٱللَّهِ',
    english: 'When you have resolved, put your trust in Allah',
    source: 'Quran 3:159',
  },
  {
    when: 'When the morning is quiet and everyone is asleep',
    arabic: 'فَٱذْكُرُونِىٓ أَذْكُرْكُمْ',
    english: 'So remember Me, I will remember you',
    source: 'Quran 2:152',
  },
  {
    when: 'From Ad-Duha, the surah of the morning light',
    arabic: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰٓ',
    english: 'Your Lord will give to you, and you will be content',
    source: 'Quran 93:5',
  },
]
