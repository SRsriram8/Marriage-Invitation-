export type Lang = 'en' | 'ta';

const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  templeDoor: `${BASE}assets/temple-door.jpg`,
  couple: `${BASE}assets/couple.png`,
  venue: `${BASE}assets/venue.jpg`,
  pattern: `${BASE}assets/pattern.jpg`,
} as const;

export const WEDDING_CONFIG = {
  bride: 'S. Varsha',
  groom: 'M. Siva Prasanth',
  weddingDateISO: '2026-12-13T06:15:00+05:30',
  weddingDateLabel: 'Sunday, 13 December 2026',
  weddingTime: '6:15 AM – 7:15 AM — Muhurtham',
  venue: 'SRI SAKTHI MAHAL',
  address: 'Sundanparappu, Sakthinagar, Kanniyakumari, Tamil Nadu 629702',
  mapsUrl: 'https://maps.app.goo.gl/RKQWBrmk72z4MYft6',
  music: {
    youtubeId: 'RsY1uHr3Ztc',
    startSeconds: 97,
  },
  brideFamily: {
    title: "Bride's Family",
    parents: 'Mr. Saravanan & Mrs. Siva Kumari',
    note: 'Daughter of',
  },
  groomFamily: {
    title: "Groom's Family",
    parents: 'Mr. Maharajan & Mrs. Krishnamaal',
    note: 'Son of',
  },
  invitationMessage:
    'Joyfully invite you to celebrate the beginning of their beautiful journey together.',
} as const;

export const EVENTS = [
  {
    name: 'Engagement',
    glyph: '◈',
    date: 'Sunday, 6 December 2026',
    time: '9:00 AM – 10:00 AM',
    venue: 'Mahadanapuram Grammam Mandapam',
    description:
      'An intimate evening of rings, blessings and the first promise between two families.',
    mapsUrl: 'https://maps.app.goo.gl/cwe5WuQHmG7REvys5',
  },
  {
    name: 'Wedding Ceremony',
    glyph: '卐',
    date: 'Sunday, 13 December 2026',
    time: '6:15 AM – 7:15 AM — Muhurtham',
    venue: 'SRI SAKTHI MAHAL',
    description:
      'The sacred saptapadi around the holy fire, witnessed by Agni and all who love them.',
    mapsUrl: 'https://maps.app.goo.gl/RKQWBrmk72z4MYft6',
  },
  {
    name: 'Reception',
    glyph: '❋',
    date: 'Sunday, 13 December 2026',
    time: '6:00 PM – 9:00 PM',
    venue: 'S.M Mahal',
    description:
      'Dinner, music and celebration as the newlyweds greet family and friends.',
    mapsUrl: 'https://maps.app.goo.gl/TWS1jZpvaTdU38ce6',
  },
] as const;

export const RITUALS = [
  {
    name: 'Ganesh Pooja',
    glyph: 'ganesha',
    description:
      'Invoking Lord Ganesha to remove all obstacles before the celebrations begin.',
  },
  {
    name: 'Mehendi',
    glyph: '❦',
    description:
      "Henna is drawn on the bride's hands — deeper the colour, deeper the love.",
  },
  {
    name: 'Haldi',
    glyph: '✦',
    description:
      'Turmeric paste blessed by elders, for a radiant glow and protection.',
  },
  {
    name: 'Sangeet',
    glyph: '♪',
    description:
      'An evening where both families sing, dance and become one.',
  },
  {
    name: 'Muhurtham',
    glyph: '卐',
    description:
      'The auspicious hour when the thaali is tied and vows are sealed.',
  },
  {
    name: 'Reception',
    glyph: '❋',
    description:
      'The first celebration as husband and wife, surrounded by loved ones.',
  },
] as const;

export const GUIDANCE = [
  {
    title: 'Dress Code',
    glyph: '❖',
    detail: 'Traditional / Ethnic attire in festive jewel tones.',
  },
  {
    title: 'Arrival Time',
    glyph: '◷',
    detail: 'Please arrive 30 minutes before the ceremony begins.',
  },
  {
    title: 'Blessings & Love',
    glyph: '✽',
    detail: 'Your presence is the greatest gift we could ask for.',
  },
] as const;

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Wedding', href: '#wedding' },
  { label: 'Events', href: '#events' },
  { label: 'Venue', href: '#venue' },
] as const;

export interface TranslationBundle {
  langLabel: string;
  bride: string;
  groom: string;
  weddingDateLabel: string;
  weddingTime: string;
  venue: string;
  address: string;
  invitationMessage: string;
  storyIntro: string;
  storyBody: string;
  families: Array<{
    title: string;
    note: string;
    parents: string;
  }>;
  relatives: Array<{
    title: string;
    names: string[];
  }>;
  events: Array<{
    name: string;
    date: string;
    time: string;
    venue: string;
    description: string;
  }>;
  rituals: Array<{
    name: string;
    description: string;
  }>;
  guidance: Array<{
    title: string;
    detail: string;
  }>;
  nav: string[];
  ui: {
    invited: string;
    openInvitation: string;
    skipIntro: string;
    blessings: string;
    together: string;
    hero: string;
    storyEyebrow: string;
    storyTitle: string;
    saveTheDate: string;
    countdownTitle: string;
    began: string;
    units: [string, string, string, string];
    celebrationsEyebrow: string;
    ceremoniesTitle: string;
    ceremoniesSubtitle: string;
    openOnMaps: string;
    traditionsEyebrow: string;
    ritualsTitle: string;
    ritualsSubtitle: string;
    whereEyebrow: string;
    venueTitle: string;
    getDirections: string;
    gratitudeEyebrow: string;
    familiesTitle: string;
    closingLine: string;
    thankYou: string;
    shareAria: string;
    shareHeadline: string;
    musicOn: string;
    musicOff: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  en: {
    langLabel: 'English',
    bride: WEDDING_CONFIG.bride,
    groom: WEDDING_CONFIG.groom,
    weddingDateLabel: WEDDING_CONFIG.weddingDateLabel,
    weddingTime: WEDDING_CONFIG.weddingTime,
    venue: WEDDING_CONFIG.venue,
    address: WEDDING_CONFIG.address,
    invitationMessage: WEDDING_CONFIG.invitationMessage,
    storyIntro: 'Together with their families',
    storyBody:
      'What began as a quiet conversation between two families has grown into a promise made before the sacred fire. We would be honoured to have you beside us as we begin this journey — with prayers, laughter, and the blessings of our elders.',
    families: [
      {
        title: WEDDING_CONFIG.brideFamily.title,
        note: WEDDING_CONFIG.brideFamily.note,
        parents: WEDDING_CONFIG.brideFamily.parents,
      },
      {
        title: WEDDING_CONFIG.groomFamily.title,
        note: WEDDING_CONFIG.groomFamily.note,
        parents: WEDDING_CONFIG.groomFamily.parents,
      },
    ],
    relatives: [
      {
        title: "Groom's Sister & Brother-in-law",
        names: ['Mrs. M. Divya Priya', 'Mr. E. Kalyana Sundaram'],
      },
      {
        title: "Bride's Brother",
        names: ['S. Sriram'],
      },
    ],
    events: EVENTS.map((e) => ({
      name: e.name,
      date: e.date,
      time: e.time,
      venue: e.venue,
      description: e.description,
    })),
    rituals: RITUALS.map((r) => ({
      name: r.name,
      description: r.description,
    })),
    guidance: GUIDANCE.map((g) => ({
      title: g.title,
      detail: g.detail,
    })),
    nav: ['Home', 'Our Story', 'Wedding', 'Events', 'Venue'],
    ui: {
      invited: 'You are cordially invited',
      openInvitation: 'Open Invitation',
      skipIntro: 'Skip Intro',
      blessings: 'With the blessings of our families',
      together: 'Together with their families',
      hero: 'Together with their families, joyfully invite you to celebrate the beginning of their beautiful journey together.',
      storyEyebrow: 'Our Story',
      storyTitle: 'Two families, one blessing',
      saveTheDate: 'Save the date',
      countdownTitle: 'Counting Down to Forever',
      began: 'The celebration has begun!',
      units: ['Days', 'Hours', 'Minutes', 'Seconds'],
      celebrationsEyebrow: 'The Celebrations',
      ceremoniesTitle: 'Wedding Ceremonies',
      ceremoniesSubtitle:
        'Two days of ritual, music and family — we hope you can join us for all of them.',
      openOnMaps: 'Open on Maps',
      traditionsEyebrow: 'Traditions',
      ritualsTitle: 'Rituals of the Wedding',
      ritualsSubtitle:
        'A few of the sacred customs that will unfold over the celebration.',
      whereEyebrow: 'Where',
      venueTitle: 'The Venue',
      getDirections: 'Get Directions',
      gratitudeEyebrow: 'Gratitude',
      familiesTitle: 'With the Blessings of Our Families',
      closingLine: 'Two hearts. One beautiful journey.',
      thankYou: 'Thank you for being part of our celebration.',
      shareAria: 'Share invitation on WhatsApp',
      shareHeadline: "you're invited!",
      musicOn: 'Pause music',
      musicOff: 'Play music',
    },
  },
  ta: {
    langLabel: 'தமிழ்',
    bride: 'S. வர்ஷா',
    groom: 'M. சிவ பிரசாந்த்',
    weddingDateLabel: 'ஞாயிறு, 13 டிசம்பர் 2026',
    weddingTime: 'காலை 6:15 முதல் 7:15 வரை — முகூர்த்தம்',
    venue: 'ஸ்ரீ சக்தி மஹால்',
    address: 'சுந்தன்பரப்பு, சக்திநகர், கன்னியாகுமரி, தமிழ்நாடு 629702',
    invitationMessage:
      'அவர்களின் புதிய வாழ்க்கைப் பயணத்தின் தொடக்கத்தைக் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்.',
    storyIntro: 'இரு குடும்பங்களின் ஆசியுடன்',
    storyBody:
      'இரு குடும்பங்களுக்கிடையே தொடங்கிய அமைதியான உரையாடல், இன்று புனித அக்னி முன் அளிக்கப்படும் வாக்குறுதியாக மலர்ந்துள்ளது. பெரியோர்களின் ஆசியுடன், பிரார்த்தனையுடன், மகிழ்ச்சியுடன் தொடங்கும் இப்பயணத்தில் நீங்களும் உடனிருக்க வேண்டுகிறோம்.',
    families: [
      {
        title: 'மணமகள் குடும்பம்',
        note: 'திருமதி & திரு.',
        parents: 'திரு. சரவணன் & திருமதி. சிவகுமாரி',
      },
      {
        title: 'மணமகன் குடும்பம்',
        note: 'திருமதி & திரு.',
        parents: 'திரு. மகாராஜன் & திருமதி. கிருஷ்ணம்மாள்',
      },
    ],
    relatives: [
      {
        title: 'அத்தான் - தங்கை',
        names: ['E. கல்யாண சுந்தரம்', 'M. திவ்யபிரியா'],
      },
      {
        title: 'சகோதரன்',
        names: ['S. ஸ்ரீராம்'],
      },
    ],
    events: [
      {
        name: 'நிச்சயதார்த்தம்',
        date: 'ஞாயிறு, 6 டிசம்பர் 2026',
        time: 'காலை 9:00 மணி முதல் 10:00 மணி வரை',
        venue: 'மகாதானபுரம் கிராமம் மண்டபம்',
        description:
          'மோதிரம் மாற்றி, பெரியோர் ஆசியுடன் இரு குடும்பங்களும் இணையும் இனிய மாலைப் பொழுது.',
      },
      {
        name: 'திருமண நிகழ்வு',
        date: 'ஞாயிறு, 13 டிசம்பர் 2026',
        time: 'காலை 6:15 முதல் 7:15 வரை — முகூர்த்தம்',
        venue: 'ஸ்ரீ சக்தி மஹால்',
        description:
          'புனித அக்னி சாட்சியாக நடைபெறும் சப்தபதியும் தாலி கட்டும் நிகழ்வும்.',
      },
      {
        name: 'வரவேற்பு',
        date: 'ஞாயிறு, 13 டிசம்பர் 2026',
        time: 'மாலை 6:00 மணி முதல் 9:00 மணி வரை',
        venue: 'எஸ்.எம் மஹால்',
        description:
          'இசை, விருந்து மற்றும் உறவினர் நண்பர்களுடன் இணைந்த மகிழ்ச்சியான கொண்டாட்டம்.',
      },
    ],
    rituals: [
      {
        name: 'விநாயகர் பூஜை',
        description:
          'தடைகள் நீங்க, விநாயகப் பெருமானை வேண்டி தொடங்கும் பூஜை.',
      },
      {
        name: 'மருதாணி',
        description:
          'மணமகளின் கைகளில் மருதாணி — நிறம் சிவக்க, அன்பும் பெருகும்.',
      },
      {
        name: 'மஞ்சள் நீராட்டு',
        description:
          'பெரியோர் ஆசியுடன் மஞ்சள் பூசி, ஒளியும் காப்பும் வேண்டும் சடங்கு.',
      },
      {
        name: 'சங்கீத்',
        description:
          'இரு குடும்பங்களும் பாடி ஆடி ஒன்றிணையும் இனிய மாலை.',
      },
      {
        name: 'முகூர்த்தம்',
        description:
          'தாலி கட்டப்படும் நல்ல நேரம் — வாழ்நாள் வாக்குறுதி நிறைவேறும் தருணம்.',
      },
      {
        name: 'வரவேற்பு',
        description:
          'கணவன் மனைவியாக முதல் கொண்டாட்டம், அன்பானவர்கள் புடைசூழ.',
      },
    ],
    guidance: [
      {
        title: 'உடை முறை',
        detail: 'பாரம்பரிய உடைகள் — பட்டு மற்றும் பண்டிகை நிறங்கள்.',
      },
      {
        title: 'வருகை நேரம்',
        detail: 'நிகழ்வு தொடங்கும் 30 நிமிடங்களுக்கு முன் வருகை தரவும்.',
      },
      {
        title: 'ஆசியும் அன்பும்',
        detail: 'உங்கள் வருகையே எங்களுக்குக் கிடைத்த பெரும் பரிசு.',
      },
    ],
    nav: ['முகப்பு', 'எங்கள் கதை', 'திருமணம்', 'நிகழ்வுகள்', 'இடம்'],
    ui: {
      invited: 'உங்களை அன்புடன் அழைக்கிறோம்',
      openInvitation: 'அழைப்பிதழைத் திறக்க',
      skipIntro: 'தவிர்க்க',
      blessings: 'எங்கள் குடும்பத்தினரின் ஆசியுடன்',
      together: 'இரு குடும்பத்தினருடன் இணைந்து',
      hero: 'இரு குடும்பத்தினருடன் இணைந்து, அவர்களின் அழகிய வாழ்க்கைப் பயணத் தொடக்கத்தைக் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்.',
      storyEyebrow: 'எங்கள் கதை',
      storyTitle: 'இரு குடும்பங்கள், ஒரே ஆசி',
      saveTheDate: 'நாளைக் குறித்துக்கொள்ளுங்கள்',
      countdownTitle: 'இனிய தருணத்திற்கான எண்ணிக்கை',
      began: 'கொண்டாட்டம் தொடங்கிவிட்டது!',
      units: ['நாட்கள்', 'மணி', 'நிமிடம்', 'வினாடி'],
      celebrationsEyebrow: 'கொண்டாட்டங்கள்',
      ceremoniesTitle: 'திருமண நிகழ்வுகள்',
      ceremoniesSubtitle:
        'இரு நாட்கள் சடங்கு, இசை மற்றும் குடும்பம் — அனைத்திலும் நீங்கள் இணைய வேண்டுகிறோம்.',
      openOnMaps: 'வரைபடத்தில் திறக்க',
      traditionsEyebrow: 'பாரம்பரியம்',
      ritualsTitle: 'திருமணச் சடங்குகள்',
      ritualsSubtitle:
        'கொண்டாட்டத்தில் நிகழவிருக்கும் சில புனித சடங்குகள்.',
      whereEyebrow: 'இடம்',
      venueTitle: 'திருமண மண்டபம்',
      getDirections: 'வழி காட்டு',
      gratitudeEyebrow: 'நன்றி',
      familiesTitle: 'எங்கள் குடும்பத்தினரின் ஆசியுடன்',
      closingLine: 'இரு இதயங்கள். ஒரே அழகிய பயணம்.',
      thankYou: 'எங்கள் கொண்டாட்டத்தில் பங்கேற்பதற்கு நன்றி.',
      shareAria: 'வாட்ஸ்அப்பில் அழைப்பிதழைப் பகிர',
      shareHeadline: 'உங்களை அன்புடன் அழைக்கிறோம்!',
      musicOn: 'இசையை நிறுத்து',
      musicOff: 'இசையை இயக்கு',
    },
  },
};
