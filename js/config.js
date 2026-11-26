/* ═══════════════════════════════════════════════════════════════
   AURELIA · config.js
   ---------------------------------------------------------------
   Main personalisation data for the site and visual editor.
   Longer copy, palette, and theme are editable here. Values
   marked SAMPLE are tasteful placeholders — replace them with
   your own before sending the link to your guests.
   ═══════════════════════════════════════════════════════════════ */

window.HEIRLOOM = {
  templateId: "aurelia",

  /* ── The couple — SAMPLE content, replace with your names ────── */
  couple: {
    partnerOne: "Evangeline",              // SAMPLE
    partnerTwo: "Theodore",                // SAMPLE
    initials:  "E · T",                    // SAMPLE — used on seals & monograms
    namesLine: "Evangeline & Theodore"     // SAMPLE — used across the site
  },

  /* ── The wedding date & time ─────────────────────────────────
     iso : ISO 8601 date-time WITH an explicit UTC offset, so the
           countdown and the calendar files are correct on every
           guest's device, wherever they are in the world.
           Format: "YYYY-MM-DDTHH:MM:SS±HH:MM"
     display / words / numerals : how the date reads in the copy. */
  wedding: {
    iso: "2027-06-19T15:00:00+01:00",                                        // EDIT
    endIso: "2027-06-19T23:30:00+01:00",                                    // EDIT — end of the celebration
    display: "Saturday, 19 June 2027 · the ceremony at three in the afternoon", // EDIT
    zoneLabel: "BST",                                                        // EDIT — optional note for guests abroad
    words: "Saturday · The Nineteenth of June · Two Thousand Twenty-Seven",  // EDIT
    numerals: "19 · 06 · 2027",                                             // EDIT
    weekday: "Saturday",                                                    // EDIT — the ornamental date row
    month: "June",                                                          // EDIT
    day: "19",                                                              // EDIT — the large numeral
    year: "2027",                                                            // EDIT
    muhuratLabel: "The Ceremony",                                           // EDIT
    muhurat: "at three o'clock, beneath the orangery glass",                // EDIT
    eventTitle: "Evangeline & Theodore — Wedding"                           // EDIT (calendar entry)
  },

  /* ── The venue ──────────────────────────────────────────────── */
  venue: {
    name: "The Orangery at Roseclere Manor",           // SAMPLE
    address: "Roseclere Manor, Orchard Lane, Kingsley, England", // SAMPLE
    mapsQuery: "Roseclere Manor, Kingsley, England",
    /* A full URL here overrides the map link built above, e.g. an
       exact Google Maps place link or an Apple Maps URL.          */
    mapUrl: ""
  },

  /* ── Copy shown throughout the invitation ────────────────────
     The visual editor can change these values without editing HTML. */
  content: {
    pageTitle: "Evangeline & Theodore · 19 June 2027 — A Wedding at the Orangery in Ivory & Gold",
    pageDescription: "Evangeline and Theodore request the pleasure of your company at The Orangery, Roseclere Manor — vows beneath the glasshouse arches on Saturday the nineteenth of June 2027. Open your invitation.",
    socialTitle: "Evangeline & Theodore — A Wedding at the Orangery · 19.06.2027",
    socialDescription: "An ivory envelope, an engraved gold seal and a garden in full bloom — you are cordially invited.",
    navStory: "Story",
    navDetails: "Events",
    navVenue: "Venue",
    navRsvp: "RSVP",
    menuInvitation: "The Invitation",
    menuStory: "Our Story",
    menuSaveDate: "Save the Date",
    menuDetails: "The Day",
    menuPalette: "The Palette",
    menuWeddingDay: "The Moments",
    menuVenue: "Venue & Location",
    menuRsvp: "Kindly Respond",
    menuCountdown: "The Countdown",
    menuClosing: "A Closing Word",
    openingEyebrow: "Together with their families, you are invited to the wedding of",
    openingHint: "Break the engraved seal to open",
    openButton: "Enter the Gardens",
    skipButton: "Skip straight to the invitation",
    envelopeAddress: "their honoured guests",
    bismillah: "Aurelia",
    invitationEyebrow: "The pleasure of your company is requested at the marriage of",
    invitationLead: "",
    invitationAnd: "and",
    invitationClosing: "Your presence is the garden in bloom",
    heroVenueLabel: "The Place",
    sceneSignboard: "Written beneath the orangery glass",
    invitationVenueSuffix: "· Kingsley",
    storyKicker: "The Chronicle",
    storyTitle: "One garden,",
    storyTitleScript: "every season after",
    storyParagraphOne: "Every good story begins with a garden. Ours began on the first warm Sunday of June, at a friend's orangery lunch — she arrived with a trug of garden roses for the table, he arrived with an armful of second-hand books and one borrowed grey coat. Between the lemon trees and the long glass light, one conversation meant for an afternoon quietly outlasted the season, and then the year.",
    storyParagraphTwo: "Three summers and two hundred letters later, Theodore led her back to the same orangery at golden hour, where a table for two waited beneath the vines — and a small gold ring waited in his coat pocket. Nothing would mean more to us than to have you there, beneath the glass and the garden roses, as we begin our longest season yet.",
    storyQuote: "One is nearer God's heart in a garden than anywhere else on earth.",
    storyQuoteLabel: "— the line she pressed between the pages of his first letter, and every letter since",
    storyNote: "chapter one, and every chapter after",
    storyNoteCredit: "— pencilled on the back of a pressed garden rose",
    storyCaptionOne: "the orangery lunch",
    storyCaptionTwo: "two hundred letters",
    storyCaptionFour: "the golden-hour proposal",
    storyAside: "and they lived",
    ayatKicker: "The Reading",
    ayatArabic: "Let me not to the marriage of true minds\nAdmit impediments. Love is not love\nWhich alters when it alteration finds,",
    ayatTranslation: "Love alters not with his brief hours and weeks,\nBut bears it out even to the edge of doom.",
    ayatReference: "William Shakespeare · Sonnet CXVI",
    saveDateTitle: "Save the Date",
    saveDateCrossing: "one summer afternoon of vows, gardens & golden hour",
    saveDateNote: "Add the date to your calendar and keep these particulars close.",
    calendarDownloadLabel: "Add to Calendar",
    calendarGoogleLabel: "Google Calendar",
    detailsKicker: "The Particulars of the Day",
    detailsTitleFirst: "The wedding",
    detailsTitleSecond: "day",
    detailsIntro: "One unhurried afternoon at the manor — at a glance.",
    eventOneLabel: "The Arrival",
    eventOneTime: "Saturday, 19 June 2027 · one o'clock",
    eventOneNote: "Champagne and a string quartet on the manor lawn — straw hats and sundresses encouraged.",
    eventTwoLabel: "The Ceremony",
    eventTwoTime: "Saturday, 19 June 2027 · three o'clock",
    eventTwoNote: "Vows beneath the glasshouse arches of the orangery, led by the registrar, framed by garden roses.",
    eventThreeLabel: "The Golden Hour",
    eventThreeTime: "Saturday, 19 June 2027 · five o'clock",
    eventThreeNote: "Photographs through the rose garden, canapés and elderflower on the south terrace.",
    eventFourLabel: "The Reception",
    eventFourTime: "Saturday, 19 June 2027 · half past six",
    eventFourNote: "Dinner and speeches at long tables beneath the glass, lit by candle and citrus tree.",
    eventFiveLabel: "The First Dance",
    eventFiveTime: "Saturday, 19 June 2027 · half past eight",
    eventFiveNote: "Dancing in the orangery hall until the lanterns come up over the orchard.",
    kindlyReplyLabel: "Kindly Reply",
    kindlyReplyNote: "Kindly send your response using the reply card further below.",
    particularsEyebrow: "The Particulars",
    particularsDateLabel: "The Date",
    particularsPlaceLabel: "The Place",
    particularsAttireLabel: "The Attire",
    particularsAttire: "Garden formal · ivory & gold",
    particularsAttireNote: "Linen suits, silk dresses and garden hats are most welcome — dress as though the roses are watching.",
    particularsCarriagesLabel: "Kindly Reply",
    particularsCarriagesTime: "the first of May, 2027",
    particularsCarriagesNote: "So the table plan is right and every seat is saved.",
    paletteKicker: "The Colours of the Garden",
    paletteTitleFirst: "The gilded",
    paletteTitleSecond: "orangery",
    paletteIntro: "Orangery ivory and engraved gold, blush garden roses and deep fern greens — the colours of the estate, worn by our favourite people.",
    dressCodeLabel: "Attire · Ivory & Gold",
    dressCodeTitle: "Colours of the gilded orangery",
    dressCodeNote: "Ivory linens, antique gold and garden greens are most welcome — a splash of blush rose would make the manor proud.",
    weddingDayKicker: "The String of Moments",
    weddingDayTitleFirst: "The wedding",
    weddingDayTitleSecond: "moments",
    venueKicker: "The Place",
    venueDescription: "A Georgian orangery of white stone and curved glass, set in five acres of rose gardens and walled orchards — citrus trees in tubs, lantern light on gravel walks, and a lawn that has hosted a hundred summers like this one.",
    venueCeremonyLabel: "Ceremony",
    venueCeremonyText: "beneath the glasshouse arches, at three o'clock",
    venueReceptionLabel: "Reception",
    venueReceptionText: "a candlelit dinner under the glass roof",
    mapButton: "View Location",
    rsvpKicker: "Your Reply",
    rsvpTitle: "Kindly Respond",
    rsvpLead: "Kindly reply by",
    rsvpNameLabel: "Your name",
    rsvpNamePlaceholder: "e.g. Charlotte Ashworth",
    rsvpNameError: "May we have your name? Two letters or more will do.",
    rsvpAttendanceLabel: "Will you be joining us?",
    rsvpAcceptLabel: "Joyfully accepts",
    rsvpDeclineLabel: "Regretfully declines",
    rsvpAttendanceError: "Please let us know whether you can come.",
    rsvpGuestsLabel: "Seats in your party",
    rsvpGuestsError: "May we have a seat count between one and the party size allowed?",
    rsvpGuestSingular: "guest",
    rsvpGuestPlural: "guests",
    rsvpDietaryLabel: "Dietary requirements",
    rsvpDietaryPlaceholder: "Vegetarian, gluten-free, allergies…",
    rsvpMessageLabel: "A note for the couple",
    rsvpMessagePlaceholder: "Memories, wishes, favourite flowers…",
    rsvpSubmitLabel: "Send Response",
    rsvpAmendLabel: "Amend the reply",
    countdownDaysLabel: "Days",
    countdownHoursLabel: "Hours",
    countdownMinutesLabel: "Minutes",
    countdownSecondsLabel: "Seconds",
    countdownKicker: "The Grand Countdown",
    countdownTitle: "counting the hours until",
    countdownPromise: "the garden gates open",
    closingScript: "with all our love",
    closingMessage: "Thank you, from the bottom of our garden, for being part of our story. May our home be a place of long lunches and longer letters, of roses pressed between pages, and of warmth in every season. Every guest who walks through our gate leaves with a flower — your presence completes our celebration.",
    closingDua: "to have and to hold, from this garden onward",
    closingDuaTranslation: "— their promise, written beneath the orangery glass",
    footerTagline: "Ivory, gold & garden green — written beneath the orangery glass."
  },

  palette: [
    { name: "Orangery Ivory", color: "#FBF7ED" },
    { name: "Antique Gold",   color: "#B18C43" },
    { name: "Blush Rose",     color: "#E9C8B4" },
    { name: "Garden Sage",    color: "#C7CBA6" },
    { name: "Deep Fern",      color: "#3D4A32" },
    { name: "Sepia Ink",      color: "#342E20" }
  ],
  theme: "aurelia",
  themeColors: {},
  fonts: {
    editorial: "playfair",
    display: "bodoni",
    script: "pinyon",
    hand: "homemadeApple",
    body: "libreCaslon"
  },

  /* ── Wedding festivities — SAMPLE words for the string of moments.
     Use one short phrase per entry; an empty list hides the section. */
  moments: ["The Arrival", "The Ceremony", "The Golden Hour", "The Reception", "The First Dance", "The Lanterns"],

  /* ── RSVP ─────────────────────────────────────────────────────
     endpoint : leave "" for the honest demonstration mode — the
                form validates and shows a preview of the reply and
                states clearly that nothing is sent or stored.
                Cloudflare's publishing service supplies the invitation-
                specific RSVP endpoint to public invitation pages.
     maxGuests: the number allowed by the invitation.
     deadline  : shown above the form.                                  */
  rsvp: {
    endpoint: "",
    maxGuests: 4,
    deadline: "the first of May, 2027"          // SAMPLE
  },

  /* ── Countdown wording (invalid or passed dates) ─────────────── */
  countdown: {
    invalidMessage: "The date is still being finalised — see the particulars below.",
    pastMessage: "The garden gates are open — thank you for being part of our story."
  },

  /* ── Optional ambient music ───────────────────────────────────
     Drop a small looping file at assets/audio/theme.mp3 and set
     src to enable the volume toggle in the navigation. Never
     autoplays; stays silent if the file is missing.                  */
  audio: {
    src: ""             // e.g. "assets/audio/theme.mp3"
  }
};
