/**
 * CENTRALIZED WEDDING DATA CONFIGURATION
 * ============================================================
 * Edit ONLY this file to update the entire wedding website!
 * Every component reads Bride/Groom names, Parents, Dates,
 * Venue, Hashtag, WhatsApp, Google Maps, Music & All Photos
 * directly from this single file.
 */

export const WEDDING_CONFIG = {
  // 1. Studio / Credit
  studioName: 'SPD Photography',

  // 2. Bride & Groom Names
  brideFirstName: 'Pragya',
  brideLastName: 'Gour',
  brideTitle: 'The Bride',
  brideParents: 'Smt. Sunita & Shri Rajendra Gour',
  brideBio:
    'Graceful, warm-hearted, and deeply rooted in timeless traditions with a contemporary soul. Brings luminous joy, quiet elegance, and radiant laughter to every moment.',
  brideTraits: ['Classical Grace', 'Artistic Soul', 'Warm Heart'],
  bridePhoto: '/images/gour/bride.jpeg',

  groomFirstName: 'Abhishek',
  groomLastName: 'Gour',
  groomTitle: 'The Groom',
  groomParents: 'Smt. Rekha & Shri Mahendra Gour',
  groomBio:
    'Thoughtful, spirited, and steadfast with an eye for wonder and devotion to family. Steps into forever holding admiration, laughter, and an unwavering promise of companionship.',
  groomTraits: ['Steadfast Spirit', 'Gentle Wit', 'Family Pride'],
  groomPhoto: '/images/gour/groom.jpeg',

  // 3. Dates & Countdown Target
  weddingDate: '26 January 2027',
  shortDateDisplay: '26 Jan 2027',
  weddingDateShort: '26 · 01 · 2027',
  weddingDayLabel: 'Tuesday, 26 January 2027',
  festivalDates: '25 & 26 January 2027',
  targetDateIso: '2027-01-26T17:30:00+05:30',

  // 4. Venue & Maps & Hashtag & WhatsApp
  weddingVenue: 'ParamShi Palace Marriage Garden',
  weddingVenueShort: '', // Optional shorter display name; leave empty to inherit weddingVenue
  directionsNote:
    'Complimentary valet parking, royal welcome hospitality, and dedicated family lounge available at the main palace gates.',
  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=ParamShi+Palace+Marriage+Garden',
  weddingHashtag: '#PragyaWedsAbhishek',
  whatsappNumber: '+91 98765 43210',
  rsvpWhatsAppNumber: '+91 9131430797',
  whatsappButtonLabel: 'RSVP via WhatsApp',

  // 5. Invitation Copy & Mantras
  sanskritShloka: 'ॐ श्री गणेशाय नमः · मंगलम भगवान विष्णुः',
  mangalikPhrase: 'शुभ विवाह · मांगलिक आमंत्रण',
  introTitle: 'Two Souls, One Eternal Rhythm',
  invitationMessage:
    'Bound by sacred vows, cherished by two loving families, and blessed under an auspicious winter sky—we invite you to witness the beginning of our forever.',
  familyHeading: 'With Blessings & Warmth of Our Families',
  familySubheading: 'Snehamantran · Heartfelt Family Invitation',
  eldersBlessing:
    'With the divine grace of our ancestors, Dada–Dadi, Nana–Nani, and the joyful presence of Chacha–Chachi, Mama–Mami, Bhaiya–Bhabhi, Didi–Jijaji, and our dearest younger ones.',
  hospitalityNote:
    'Awaiting your warm presence at every ritual, from morning Mata Pujan prayers to the royal Reception feast.',

  // 6. Background Music (presets: 'royal' | 'divine' | 'cinematic' | 'celebration', or provide customAudioUrl e.g. '/audio/shehnai.mp3')
  backgroundMusic: {
    enabled: true,
    preset: 'royal',
    customAudioUrl: '/audio/mangal-rang.mp3',
    title: 'Mangal Rang',
    volume: 0.65,
  },

  // 7. Couple Photos (used in heroes, portals & couple sections)
  couplePhotos: {
    heroImage: '/images/gour/couple-2.jpeg',
    secondaryImage: '/images/gour/couple-4.jpeg',
    pastelImage: '/images/gour/couple-4.jpeg',
    ghatImage: '/images/gour/couple-4.jpeg',
    ganeshImage: '/images/gour/ganesh-pujan.jpeg',
    baaratImage: '/images/gour/baarat.jpeg',
    pheresImage: '/images/gour/pheres.jpeg',
    receptionImage: '/images/gour/reception.jpeg',
    portraits: [
      {
        src: '/images/gour/couple-2.jpeg',
        title: 'Golden Sunset Meadow',
        caption: 'Together in serene evening warmth',
      },
      {
        src: '/images/gour/couple-4.jpeg',
        title: 'Sacred Temple Ghat Sunset',
        caption: 'Dancing beside the evening sunset ghats',
      },
    ],
  },

  // 8. Wedding Events Schedule & Photos
  events: [
    {
      id: 'mata-pujan',
      day: 'Day One',
      date: '25 January 2027',
      shortDate: '25 Jan',
      title: 'Mata Pujan',
      time: '8:00 AM',
      vibe: 'Sacred Dawn Ritual',
      location: 'Mata Pujan – Hometown',
      mapLink: 'https://maps.app.goo.gl/QevjXPV1ViYVd56z8',
      image: '/images/gour/mata-pujan.jpeg',
      secondaryImage: '/images/gour/ganesh-pujan.jpeg',
      gallery: [
        {
          src: '/images/gour/mata-pujan.jpeg',
          title: 'Mata Pujan Aarti',
          caption: 'Morning prayers seeking Maa Bhagwati’s divine blessings',
        },
        {
          src: '/images/gour/ganesh-pujan.jpeg',
          title: 'Ganesh Pujan Invocation',
          caption: 'Vakratunda Mahakaya auspicious start & floral offerings',
        },
      ],
      description:
        'Morning prayers seeking divine blessings from Maa Bhagwati and Lord Ganesha along with ancestral grace before the wedding festivities unfold.',
    },
    {
      id: 'haldi-carnival',
      day: 'Day One',
      date: '25 January 2027',
      shortDate: '25 Jan',
      title: 'Haldi Carnival',
      time: '2:00 PM',
      vibe: 'Sunlit Marigold Revelry',
      location: '',
      image: '/images/gour/haldi.jpeg',
      gallery: [
        {
          src: '/images/gour/haldi.jpeg',
          title: 'Haldi Carnival Glow',
          caption: 'Sunlit marigold blooms, turmeric blessings, and radiant joy',
        },
      ],
      description:
        'Sacred turmeric blessings, showers of fresh marigold petals, folk dholak melodies, and vibrant afternoon festivities.',
    },
    {
      id: 'sangeet',
      day: 'Day One',
      date: '25 January 2027',
      shortDate: '25 Jan',
      title: 'Sangeet',
      time: '7:00 PM',
      vibe: 'Twilight Music & Dance',
      location: '',
      image: '/images/gour/sangeet.jpeg',
      gallery: [
        {
          src: '/images/gour/sangeet.jpeg',
          title: 'Sangeet Choreography & Gala',
          caption: 'An enchanting evening of dance, melodies, and twinkling lights',
        },
      ],
      description:
        'An enchanting evening of choreographed family performances, soulful music, shimmering lights, and celebratory toasts.',
    },
    {
      id: 'baraat-agman',
      day: 'Day Two',
      date: '26 January 2027',
      shortDate: '26 Jan',
      title: 'Baraat Agman',
      time: '2:00 PM',
      vibe: 'Grand Royal Procession',
      location: '',
      image: '/images/gour/baarat.jpeg',
      gallery: [
        {
          src: '/images/gour/baarat.jpeg',
          title: 'Shahi Baraat Agman',
          caption: 'Royal groom arrival amidst glowing palace lights',
        },
      ],
      description:
        'Resplendent royal arrival of the groom amidst thunderous dhol-nagada, brass fanfare, and warm Milni welcomes.',
    },
    {
      id: 'phere',
      day: 'Day Two',
      date: '26 January 2027',
      shortDate: '26 Jan',
      title: 'Phere',
      time: '5:30 PM',
      vibe: 'Sacred Vows Around Agni',
      location: '',
      image: '/images/gour/pheres.jpeg',
      gallery: [
        {
          src: '/images/gour/pheres.jpeg',
          title: 'Sacred Vedic Phere',
          caption: 'Taking seven eternal vows around the sacred Agni',
        },
      ],
      description:
        'As twilight descends, Vedic chants echo beneath the floral mandap while two souls take seven sacred vows around the holy fire.',
    },
    {
      id: 'reception',
      day: 'Day Two',
      date: '26 January 2027',
      shortDate: '26 Jan',
      title: 'Reception',
      time: '7:00 PM',
      vibe: 'Grand Starlit Banquet',
      location: '',
      image: '/images/gour/reception.jpeg',
      gallery: [
        {
          src: '/images/gour/reception.jpeg',
          title: 'Grand Evening Reception',
          caption: 'Celebrating the newlyweds beneath evening lights & stars',
        },
      ],
      description:
        'A lavish royal banquet under chandeliers and stars celebrating the newlyweds with heartfelt blessings and culinary artistry.',
    },
  ],
};

// --- AUTO-DERIVED COMPUTED FIELDS (Do not edit below manually unless extending) ---
const brideFull = `${WEDDING_CONFIG.brideFirstName} ${WEDDING_CONFIG.brideLastName}`.trim();
const groomFull = `${WEDDING_CONFIG.groomFirstName} ${WEDDING_CONFIG.groomLastName}`.trim();
const brideInit = (WEDDING_CONFIG.brideFirstName[0] || 'P').toUpperCase();
const groomInit = (WEDDING_CONFIG.groomFirstName[0] || 'A').toUpperCase();
const cleanPhone = WEDDING_CONFIG.whatsappNumber.replace(/[^\d]/g, '');

export const WEDDING_TARGET_ISO = WEDDING_CONFIG.targetDateIso;

export function buildWhatsAppUrl(customMessage) {
  const defaultMsg = `Namaste! Sending heartfelt blessings & RSVP for ${WEDDING_CONFIG.brideFirstName} & ${WEDDING_CONFIG.groomFirstName} (${WEDDING_CONFIG.weddingDate}) at ${WEDDING_CONFIG.weddingVenue}. ${WEDDING_CONFIG.weddingHashtag}`;
  const msg = customMessage || defaultMsg;
  if (!cleanPhone) return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
}

export const WEDDING_DATA = {
  studio: WEDDING_CONFIG.studioName,
  hashtag: WEDDING_CONFIG.weddingHashtag,
  dateDisplay: WEDDING_CONFIG.weddingDate,
  shortDateDisplay: WEDDING_CONFIG.shortDateDisplay,
  dateShort: WEDDING_CONFIG.weddingDateShort,
  festivalDates: WEDDING_CONFIG.festivalDates,
  weddingDayLabel: WEDDING_CONFIG.weddingDayLabel,
  targetDateIso: WEDDING_CONFIG.targetDateIso,
  sanskritShloka: WEDDING_CONFIG.sanskritShloka,
  mangalikPhrase: WEDDING_CONFIG.mangalikPhrase,

  // Intuitive top-level aliases matching common edits
  groomName: groomFull,
  brideName: brideFull,
  groomParents: WEDDING_CONFIG.groomParents,
  brideParents: WEDDING_CONFIG.brideParents,
  weddingDate: WEDDING_CONFIG.weddingDate,
  weddingVenue: WEDDING_CONFIG.weddingVenue,
  weddingHashtag: WEDDING_CONFIG.weddingHashtag,
  whatsappNumber: WEDDING_CONFIG.whatsappNumber,
  googleMapsLink: WEDDING_CONFIG.googleMapsLink,
  invitationMessage: WEDDING_CONFIG.invitationMessage,
  backgroundMusic: WEDDING_CONFIG.backgroundMusic,
  groomPhoto: WEDDING_CONFIG.groomPhoto,
  bridePhoto: WEDDING_CONFIG.bridePhoto,

  bride: {
    firstName: WEDDING_CONFIG.brideFirstName,
    lastName: WEDDING_CONFIG.brideLastName,
    fullName: brideFull,
    title: WEDDING_CONFIG.brideTitle,
    parents: `Daughter of ${WEDDING_CONFIG.brideParents}`,
    bio: WEDDING_CONFIG.brideBio,
    traits: WEDDING_CONFIG.brideTraits,
    image: WEDDING_CONFIG.bridePhoto,
  },

  groom: {
    firstName: WEDDING_CONFIG.groomFirstName,
    lastName: WEDDING_CONFIG.groomLastName,
    fullName: groomFull,
    title: WEDDING_CONFIG.groomTitle,
    parents: `Son of ${WEDDING_CONFIG.groomParents}`,
    bio: WEDDING_CONFIG.groomBio,
    traits: WEDDING_CONFIG.groomTraits,
    image: WEDDING_CONFIG.groomPhoto,
  },

  couple: {
    names: `${brideFull} & ${groomFull}`,
    shortNames: `${WEDDING_CONFIG.brideFirstName} & ${WEDDING_CONFIG.groomFirstName}`,
    monogram: `${brideInit} & ${groomInit}`,
    dotMonogram: `${brideInit}·${groomInit}`,
    introTitle: WEDDING_CONFIG.introTitle,
    introQuote: WEDDING_CONFIG.invitationMessage,
    storyChapters: [
      {
        chapter: '01',
        title: 'Written in Auspicious Stars',
        text: 'What began as warm introductions blossomed through unhurried conversations, shared family values, and an effortless understanding that felt unmistakably destined.',
      },
      {
        chapter: '02',
        title: 'Two Families Become One',
        text: 'With blessings from elders and joyful anticipation across generations, our homes came together to weave a celebration steeped in culture, music, and warmth.',
      },
      {
        chapter: '03',
        title: 'Seven Sacred Steps Ahead',
        text: `On the auspicious evening of ${WEDDING_CONFIG.weddingDate}, around the sacred fire at ${WEDDING_CONFIG.weddingVenue}, two lives unite as one timeless symphony.`,
      },
    ],
    heroImage: WEDDING_CONFIG.couplePhotos.heroImage,
    secondaryImage: WEDDING_CONFIG.couplePhotos.secondaryImage,
    pastelImage: WEDDING_CONFIG.couplePhotos.pastelImage,
    ghatImage: WEDDING_CONFIG.couplePhotos.ghatImage,
    ganeshImage: WEDDING_CONFIG.couplePhotos.ganeshImage,
    baaratImage: WEDDING_CONFIG.couplePhotos.baaratImage,
    pheresImage: WEDDING_CONFIG.couplePhotos.pheresImage,
    receptionImage: WEDDING_CONFIG.couplePhotos.receptionImage,
    couplePhotos: WEDDING_CONFIG.couplePhotos.portraits,
  },

  family: {
    heading: WEDDING_CONFIG.familyHeading,
    subheading: WEDDING_CONFIG.familySubheading,
    houseTitle: `Royal Houses of ${WEDDING_CONFIG.brideLastName} & ${WEDDING_CONFIG.groomLastName}`,
    brideFamilyTitle: 'Bride’s Family',
    brideParents: WEDDING_CONFIG.brideParents,
    groomFamilyTitle: 'Groom’s Family',
    groomParents: WEDDING_CONFIG.groomParents,
    eldersBlessing: WEDDING_CONFIG.eldersBlessing,
    childrenRequest: `“Our hearts and courtyard await your footsteps — please come grace the wedding of ${WEDDING_CONFIG.brideFirstName} Didi & ${WEDDING_CONFIG.groomFirstName} Bhaiya!”`,
    hospitalityNote: WEDDING_CONFIG.hospitalityNote,
  },

  venue: {
    name: WEDDING_CONFIG.weddingVenue,
    shortName: WEDDING_CONFIG.weddingVenueShort || WEDDING_CONFIG.weddingVenue,
    city: WEDDING_CONFIG.weddingVenue,
    addressLine: WEDDING_CONFIG.weddingVenue,
    dates: WEDDING_CONFIG.festivalDates,
    mapsUrl:
      WEDDING_CONFIG.googleMapsLink ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(WEDDING_CONFIG.weddingVenue)}`,
    directionsNote: WEDDING_CONFIG.directionsNote,
    image: WEDDING_CONFIG.couplePhotos.secondaryImage,
  },

  whatsapp: {
    number: WEDDING_CONFIG.whatsappNumber,
    cleanNumber: cleanPhone,
    buttonLabel: WEDDING_CONFIG.whatsappButtonLabel,
    url: buildWhatsAppUrl(),
  },

  rsvp: {
    whatsappNumber: WEDDING_CONFIG.rsvpWhatsAppNumber.replace(/[^\d]/g, ''),
  },

  music: WEDDING_CONFIG.backgroundMusic,

  events: WEDDING_CONFIG.events.map((ev) => ({
    ...ev,
    location: ev.location || WEDDING_CONFIG.weddingVenue,
    mapsUrl: ev.mapsUrl || ev.mapLink || '',
  })),
};
