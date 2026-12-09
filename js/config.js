/* =====================================================================
   WEDDING CONFIG — the single source of truth for every name, date,
   venue and contact on the site. Edit values here only.
   ===================================================================== */
window.weddingConfig = {
  invocation: "॥ श्री गणेशाय नमः ॥",

  groom: {
    name: "Vikash", nickname: "Abhishek",
    nameHi: "विकाश", nicknameHi: "अभिषेक"
  },
  bride: {
    name: "Payal", nickname: "Sapna",
    nameHi: "पायल", nicknameHi: "सपना"
  },
  monogram: "VP",

  /* Countdown target (IST). The date must stay 25 Feb 2027. */
  weddingDateTime: "2027-02-25T19:00:00+05:30",
  weddingDate: "2027-02-25",
  tilakDate: "2027-02-21",
  tilakVenue: "Khambha",
  weddingVenue: "Rediya",

  /* General time. Show it only where a time is needed (Tilak & Wedding). */
  generalTime: {
    hi: "शाम 7 बजे से आपके आगमन तक",
    en: "From 7:00 PM onwards until your arrival"
  },

  message: {
    hi: "परमपिता परमेश्वर की असीम कृपा से हमारे परिवार में शुभ विवाह का मंगल अवसर आया है। इस पावन अवसर पर आप सपरिवार पधारकर नवदंपति को अपना आशीर्वाद प्रदान करें।",
    en: "With the divine blessings of Almighty, we are delighted to invite you and your family to grace the auspicious wedding celebrations of Vikash & Payal."
  },

  /* ---------------- Families (spellings are exact — do not change) ---------------- */
  families: {
    groom: {
      titleHi: "वर पक्ष", titleEn: "Groom's Family",
      generations: [
        { labelEn: "Grand S/o", labelHi: "पोते",
          hi: "स्व. अहिल्या देवी एवं स्व. बलराम पाण्डेय",
          en: "Late Ahilya Devi & Late Balram Pandey" },
        { labelEn: "S/o", labelHi: "पुत्र",
          hi: "श्रीमती किरण पाण्डेय एवं श्री अश्विनी पाण्डेय",
          en: "Smt. Kiran Pandey & Shri Ashwini Pandey" }
      ],
      addressHi: ["ग्राम – खम्भा, पोस्ट – सोनौरा,", "थाना – माली,", "जिला – औरंगाबाद, बिहार"],
      addressEn: ["Gram – Khambha, P.O. – Sonoura,", "P.S. – Mali,", "District – Aurangabad, Bihar"]
    },
    bride: {
      titleHi: "वधू पक्ष", titleEn: "Bride's Family",
      generations: [
        { labelEn: "Grand D/o", labelHi: "पोती",
          hi: "स्व. रामपति दुबे एवं स्व. कमता दुबे",
          en: "Late Rampati Dubey & Late Kamta Dubey" },
        { labelEn: "D/o", labelHi: "पुत्री",
          hi: "श्रीमती शोभा दुबे एवं श्री कृष्ण मुरारी दुबे",
          en: "Smt. Shobha Dubey & Shri Krishna Murari Dubey" }
      ],
      addressHi: ["ग्राम – रेडिया, पोस्ट – पिरौटा,", "थाना – एनटीपीसी खैरा,", "जिला – औरंगाबाद, बिहार"],
      addressEn: ["Gram – Rediya, P.O. – Pirota,", "Police Station – NTPC Khaira,", "District – Aurangabad, Bihar"]
    }
  },

  /* ---------------- Programme (dates are exact — do not change) ---------------- */
  events: [
    { id: "tilak", icon: "tilak", date: "2027-02-21",
      dateHi: "21 फरवरी 2027", dateEn: "21 February 2027",
      dayHi: "रविवार", dayEn: "Sunday",
      nameHi: "तिलक समारोह", nameEn: "Tilak Ceremony",
      venueHi: "खम्भा", venueEn: "Khambha", showTime: true },
    { id: "haldi", icon: "haldi", date: "2027-02-22",
      dateHi: "22 फरवरी 2027", dateEn: "22 February 2027",
      dayHi: "सोमवार", dayEn: "Monday",
      nameHi: "हल्दी समारोह", nameEn: "Haldi Ceremony" },
    { id: "mehendi", icon: "mehendi", date: "2027-02-23",
      dateHi: "23 फरवरी 2027", dateEn: "23 February 2027",
      dayHi: "मंगलवार", dayEn: "Tuesday",
      nameHi: "मेहंदी समारोह", nameEn: "Mehendi Ceremony" },
    { id: "sangeet", icon: "sangeet", date: "2027-02-24",
      dateHi: "24 फरवरी 2027", dateEn: "24 February 2027",
      dayHi: "बुधवार", dayEn: "Wednesday",
      nameHi: "संगीत समारोह", nameEn: "Sangeet Ceremony" },
    { id: "wedding", icon: "wedding", date: "2027-02-25",
      dateHi: "25 फरवरी 2027", dateEn: "25 February 2027",
      dayHi: "गुरुवार", dayEn: "Thursday",
      nameHi: "शुभ विवाह", nameEn: "The Wedding",
      venueHi: "रेडिया", venueEn: "Rediya", showTime: true, highlight: true }
  ],

  /* ---------------- Venues ---------------- */
  venues: [
    { id: "tilak", eventHi: "तिलक समारोह", eventEn: "Tilak Venue",
      nameHi: "खम्भा", nameEn: "Khambha", dateEn: "21 February 2027", dateHi: "21 फरवरी 2027",
      addressHi: ["ग्राम – खम्भा, पोस्ट – सोनौरा,", "थाना – माली,", "जिला – औरंगाबाद, बिहार"],
      addressEn: ["Gram – Khambha, P.O. – Sonoura,", "P.S. – Mali,", "District – Aurangabad, Bihar"],
      mapsQuery: "Khambha, Sonoura, Aurangabad, Bihar" },
    { id: "wedding", eventHi: "शुभ विवाह", eventEn: "Wedding Venue",
      nameHi: "रेडिया", nameEn: "Rediya", dateEn: "25 February 2027", dateHi: "25 फरवरी 2027",
      addressHi: ["ग्राम – रेडिया, पोस्ट – पिरौटा,", "थाना – एनटीपीसी खैरा,", "जिला – औरंगाबाद, बिहार"],
      addressEn: ["Gram – Rediya, P.O. – Pirota,", "Police Station – NTPC Khaira,", "District – Aurangabad, Bihar"],
      mapsQuery: "Rediya, Pirota, NTPC Khaira, Aurangabad, Bihar", primary: true }
  ],

  /* ---------------- Wedding house ----------------
     Set `photo` to e.g. "assets/images/house.webp" to replace the illustration. */
  house: { photo: "assets/images/house-decorated.webp", photoAlt: "Our family home decorated with fairy lights, flower arches and a red carpet for the wedding" },

  /* ---------------- Gallery ----------------
     Add real photos by setting `src` (WebP recommended, ~1200px wide).
     Videos work too: `src: "assets/videos/haldi.mp4"` (MP4/WebM, keep under ~10 MB),
     optional `poster: "assets/images/haldi.jpg"` as the still shown before it loads.
     Designs made in Canva / Pixlr: export as JPG/PNG/MP4, put the file in assets/images or assets/videos.
     Empty `src` shows an elegant placeholder tile. */
  /* "Our Memories" section on/off. Set to true to show it again (the posters + video stay in the RSVP section either way). */
  showGallery: false,
  /* "Important Dates" section — hidden: Programme Schedule + Venues already show the same details */
  showDates: false,

  /* "The Couple" section (portraits) on/off. When off, the menu shows "Family" instead of "Couple". */
  showCouple: false,

  /* First visit (plain link, no name known yet): ask the guest's name over a blurred invitation. Set false to switch off. */
  askGuestName: true,
  /* After a guest types their name in that prompt, their personal card downloads automatically as a PDF. */
  autoDownloadCardPdf: true,

  /* Designed posters + video are generated by `node tools/media.js` (re-run after changing dates/names). */
  gallery: [
    { src: "assets/videos/invitation.mp4", poster: "assets/images/invitation-video-poster.jpg", caption: "Video Invitation", captionHi: "वीडियो निमंत्रण", shape: "story" },
    { src: "assets/images/poster-save.jpg",    art: "couple",  caption: "Save the Date",    captionHi: "शुभ विवाह", shape: "poster" },
    { src: "assets/images/poster-tilak.jpg",   art: "wedding", caption: "Tilak Ceremony",   captionHi: "तिलक समारोह", shape: "poster" },
    { src: "assets/images/poster-haldi.jpg",   art: "haldi",   caption: "Haldi Ceremony",   captionHi: "हल्दी समारोह", shape: "poster" },
    { src: "assets/images/poster-mehendi.jpg", art: "mehendi", caption: "Mehendi Ceremony", captionHi: "मेहंदी समारोह", shape: "poster" },
    { src: "assets/images/poster-sangeet.jpg", art: "wedding", caption: "Sangeet Ceremony", captionHi: "संगीत समारोह", shape: "poster" },
    { src: "assets/images/poster-wedding.jpg", art: "wedding", caption: "The Wedding",      captionHi: "शुभ विवाह", shape: "poster" },
    { src: "assets/images/house-decorated.webp", art: "home", caption: "Our Home, Decorated", captionHi: "सजा हुआ घर", tall: true }
  ],

  /* Video invitation + WhatsApp status image (shown in the RSVP section with download / share). */
  media: {
    video: "assets/videos/invitation.mp4", videoPoster: "assets/images/invitation-video-poster.jpg", videoFile: "Vikash-Payal-Video-Invitation.mp4",
    status: "assets/images/status-save-the-date.jpg", statusFile: "Vikash-Payal-Save-the-Date.jpg"
  },

  /* ---------------- Saptapadi (seven sacred vows) ---------------- */
  saptapadi: [
    { hi: "अन्न और पोषण के लिए",              en: "For nourishment and plenty" },
    { hi: "शक्ति और उत्तम स्वास्थ्य के लिए",      en: "For strength and good health" },
    { hi: "धन-धान्य और समृद्धि के लिए",          en: "For wealth and prosperity" },
    { hi: "सुख और पारिवारिक सौहार्द के लिए",     en: "For happiness and family harmony" },
    { hi: "संतान के आशीर्वाद के लिए",            en: "For the blessing of children" },
    { hi: "दीर्घायु और हर ऋतु में साथ के लिए",    en: "For long life together through every season" },
    { hi: "आजीवन मित्रता और विश्वास के लिए",     en: "For lifelong friendship and trust" }
  ],

  /* Portrait photos for the couple section, e.g. "assets/images/vikash.webp".
     Empty = elegant monogram arch. */
  portraits: { groom: "", bride: "" },

  /* Tri-fold invitation card (regenerate with `node tools/render.js` after any edit).
     `base` + `meta` are the blank-name version the site uses to print each guest's name. */
  card: {
    src: "assets/invitation-card.jpg",
    preview: "assets/invitation-card-preview.jpg",
    base: "assets/card-base.jpg",
    meta: "assets/card-meta.json",
    file: "Vikash-Payal-Wedding-Invitation.jpg"
  },

  /* ---------------- RSVP contacts ----------------
     Country code + digits only. Contacts with an empty phone are hidden. */
  rsvp: {
    familyHi: "पाण्डेय परिवार", familyEn: "Pandey Pariwar",
    contacts: [
      { name: "Pandey Pariwar", phone: "919934941508", whatsapp: "919934941508" }
    ]
  },

  /* Floating "send invitation" button. Leave empty so the guest picks a
     contact in WhatsApp, or set digits-only number to target one person. */
  whatsappShareNumber: "",
  whatsappMessage: "शुभ विवाह 🙏\n\nविकाश (अभिषेक) एवं पायल (सपना)\n\n25 फरवरी 2027\n\nआप सपरिवार सादर आमंत्रित हैं।",

  /* ---------------- Music (OFF by default; starts only when the guest taps 🎵) ----------------
     Song: Shiv Stuti (file supplied by the family). The site plays the light copy `src`; the video uses `videoSrc`.
     After changing the song or videoStart, run `node tools/media.js --audio-only` to update the video soundtrack.
     Remove `src` to go back to the built-in original Raag Bhupali tune (`generated: true`, no copyright issue). */
  music: {
    src: "assets/audio/shiv-stuti.mp3",           // website music button (light 96 kbps copy, loops)
    videoSrc: "assets/audio/Shiv Stuti.mp3",      // full-quality original, used by `node tools/media.js` for the video
    videoStart: 0,                                // seconds into the song where the 29 s video soundtrack starts
    generated: true                               // fallback: the built-in tune if the song file is missing
  },

  footer: { tagline: "With love, blessings & togetherness", familyHi: "पाण्डेय परिवार", familyEn: "Pandey Pariwar" },

  /* Small visitor counter in the footer (free Abacus counter API, no cookies / no tracking).
     Each browser is counted once. Set `namespace: ""` to switch it off. */
  visitorCounter: { api: "https://abacus.jasoncameron.dev", namespace: "vp-shubh-vivah-2027", key: "visits", cardsKey: "cards" },

  /* Private guest log in your own Google Sheet (names typed for cards, downloads, shares, personal-link opens).
     Setup steps: README → "Guest log (Google Sheet)". Paste the Web app URL here; leave "" to switch it off. */
  guestLog: { sheetUrl: "https://script.google.com/macros/s/AKfycbwDoUFv4upcTu7f2FAhvd2t4DD35S-edvDg_yNX808C7Eh9KExXLIq76GT_FyoH1nT7/exec" }
};
