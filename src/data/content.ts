export type Project = {
  id: string
  drawing: string
  flip: boolean
  who: string
  title: string
  tabs: { label: string; text: string }[]
  link?: { href: string; label: string }
}
export const email = 'manar@elgamil.dev'
export const projects: Project[] = [
  {
    id: 'arca',
    drawing: 'ship',
    flip: true,
    who: 'Arca Platforms, since 2026',
    title: 'Ships that lose their signal',
    tabs: [
      { label: 'Problem', text: 'Far from shore the connection drops, and readings from the ship can go missing.' },
      { label: 'What I do', text: 'I work on the small computer on board that keeps every reading safe.' },
      { label: 'What changes', text: 'When the signal returns, the newest readings arrive first and the rest follow.' },
      { label: 'Built with', text: 'Python, Azure, TimescaleDB and Docker.' },
    ],
  },
  {
    id: 'suqya',
    drawing: 'drop',
    flip: false,
    who: 'Suqya, my own app',
    title: 'People memorizing the Quran',
    tabs: [
      { label: 'Problem', text: 'Learning a page is one thing. Keeping it is another.' },
      { label: 'What I do', text: 'I made Suqya to plan your revision, alone or with a class.' },
      {
        label: 'What changes',
        text: 'You open it and know what to revise today, in Arabic or English, even without internet.',
      },
      { label: 'Built with', text: 'Next.js, TypeScript, Supabase and Cloudflare.' },
    ],
    link: { href: 'https://suqya.app', label: 'Visit suqya.app' },
  },
  {
    id: 'pivotal',
    drawing: 'env',
    flip: true,
    who: 'Pivotal Growth, with VMG and Knorket, 2025',
    title: 'Reports that send themselves',
    tabs: [
      {
        label: 'Problem',
        text: 'Every finished report still had to be converted, saved and sent to the right person.',
      },
      {
        label: 'What I did',
        text: 'I proposed a simpler plan. Then I built the system that turns each report into a PDF, saves it to SharePoint and sends it to the right person.',
      },
      {
        label: 'What changed',
        text: 'It was ready in two months. There is less to do by hand, and each report reaches the right person.',
      },
      { label: 'Built with', text: 'Python, serverless AWS and SharePoint.' },
    ],
    link: {
      href: 'https://www.newswire.ca/news-releases/pivotal-growth-inc-launches-enhanced-ai-enabled-leadership-intelligence-to-transform-talent-decisions-and-accelerate-leadership-development-807281852.html',
      label: 'Read the announcement',
    },
  },
  {
    id: 'allswater',
    drawing: 'knot',
    flip: false,
    who: 'Allswater, with VMG',
    title: 'Time off that never reached payroll',
    tabs: [
      { label: 'Problem', text: 'Time off was kept in one system and timesheets in another.' },
      { label: 'What I did', text: 'I connected the two.' },
      { label: 'What changed', text: 'An approved day off now shows up where it needs to, without anyone copying it.' },
      { label: 'Built with', text: 'AWS Lambda, DynamoDB and Azure.' },
    ],
  },
]
export const earlier = [
  {
    title: 'Quarter-end finance',
    text: 'Calculations that ran by hand now run on their own. The team became 15% more efficient.',
    where: 'AXIS Capital, 2023',
  },
  {
    title: 'A help desk chatbot',
    text: 'It cut tickets by 20%. I also made the posters that got people to use it.',
    where: 'MOBIA, 2022',
  },
  {
    title: 'Calmer hospital bookings',
    text: 'Predicting the busy and quiet times for the IWK, from past bookings.',
    where: 'First place, Shiftkey hackathon, 2024',
  },
  {
    title: 'Pictures of rare fish',
    text: 'Generated images that make test data cheaper for researchers.',
    where: 'First place, Shiftkey hackathon, 2024',
  },
]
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
