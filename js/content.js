/**
 * @fileoverview Single source of truth for Willows Beauty Salon website and 14-day social pack.
 * Classic script attached to window.WILLOWS_CONTENT (also CommonJS-compatible for Node tooling/tests).
 *
 * Content Status Legend:
 *  - "VERIFIED"   : Directly transcribed from client materials (sign.jpg, pricelist-nails.jpg, pricelist-hair.jpg, services.jpg)
 *  - "DRAFT COPY" : Original marketing wording making zero unverified factual claims
 *  - "DEMO"       : Sample placeholder standing in for missing client details (tagged visibly as Demo)
 *  - "UNKNOWN"    : Missing detail not guessed; marked to be confirmed with the client
 */
(function (root) {
  'use strict';

  /**
   * @typedef {'VERIFIED'|'DRAFT COPY'|'DEMO'|'UNKNOWN'} ContentStatus
   * @typedef {'confirmed'|'confirm'} ConfirmFlag
   */

  const BRAND = {
    /** Single constant so apostrophe choice ("Willows" vs "Willow's") is a one-line change. */
    wordmark: 'Willows',
    descriptor: 'Beauty Salon',
    fullName: 'Willows Beauty Salon',
    printedVariants: ["Willow's Beauty", "Willow's Nails", "Willow's Hair"],
    tagline: 'Nails, hair, brows, lashes, makeup & massage in Atlantis.',
    status: 'VERIFIED',
    source: 'sign.jpg, pricelist-nails.jpg, pricelist-hair.jpg, services.jpg',
    flag: 'confirm',
    flagNote: 'Confirm preferred apostrophe spelling ("Willows Beauty Salon" on sign vs "Willow\'s" on price lists) and obtain original logo file.'
  };

  const CONTACT = {
    /** Single constant for the WhatsApp / phone number across site, booking, and social pack. */
    phoneDisplay: '071 039 2095',
    phoneRaw: '0710392095',
    whatsappIntl: '27710392095',
    whatsappBaseUrl: 'https://wa.me/27710392095',
    leadTimeDays: 2,
    leadTimeRule: 'Appointments 2 days in advance',
    primaryTown: 'Atlantis',
    province: 'Western Cape',
    country: 'South Africa',
    houseCallAreas: ['Atlantis', 'Mamre'],
    status: 'VERIFIED',
    source: 'sign.jpg, services.jpg',
    flag: 'confirmed'
  };

  /** Single constant for footer builder credit placeholder. */
  const BUILDER_CREDIT = 'Concept preview prepared for Willows Beauty Salon — builder credit placeholder.';

  /** @type {Array<object>} */
  const SERVICE_CATEGORIES = [
    {
      id: 'nails',
      title: 'Nails',
      subtitle: 'Manicure, pedicure & nail art',
      status: 'VERIFIED',
      source: 'sign.jpg, pricelist-nails.jpg, services.jpg',
      specialNotice: {
        text: 'Listed under "Special" on her nail price list — confirm whether these prices are permanent.',
        status: 'VERIFIED',
        source: 'pricelist-nails.jpg',
        flag: 'confirm'
      },
      groups: [
        {
          id: 'manicure',
          name: 'Manicure',
          status: 'VERIFIED',
          source: 'pricelist-nails.jpg, services.jpg',
          items: [
            {
              id: 'gel-hand',
              name: 'Gel hand',
              priceZar: 150,
              unit: null,
              note: null,
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirmed'
            },
            {
              id: 'rubber-base-overlay',
              name: 'Rubber base overlay',
              priceZar: 200,
              unit: null,
              note: 'Printed as "Rubber bass" on price list; corrected to "Rubber base".',
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirmed'
            },
            {
              id: 'soft-gel-tip',
              name: 'Soft gel tip',
              priceZar: 200,
              unit: null,
              note: null,
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirmed'
            },
            {
              id: 'acrylic',
              name: 'Acrylic',
              priceZar: 200,
              unit: null,
              note: null,
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirmed'
            }
          ]
        },
        {
          id: 'pedicure',
          name: 'Pedicure',
          status: 'VERIFIED',
          source: 'pricelist-nails.jpg, services.jpg',
          incompleteList: true,
          incompleteNote: 'At least one further pedicure line is cropped off on the original price list — full list to be confirmed.',
          items: [
            {
              id: 'gel-toes',
              name: 'Gel toes',
              priceZar: 100,
              unit: null,
              note: null,
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirmed'
            },
            {
              id: 'gel-pedicure',
              name: 'Gel pedicure',
              priceZar: 200,
              unit: null,
              note: null,
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirmed'
            }
          ]
        },
        {
          id: 'nail-art',
          name: 'Nail Art (Add-ons)',
          status: 'VERIFIED',
          source: 'pricelist-nails.jpg, services.jpg',
          items: [
            {
              id: 'art-french',
              name: 'French',
              priceZar: 50,
              unit: 'unit to be confirmed (per nail or per set)',
              note: 'Label partly obscured on original price list.',
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirm'
            },
            {
              id: 'art-other',
              name: 'Other art',
              priceZar: 10,
              unit: 'unit to be confirmed (per nail or per set)',
              note: 'Label partly obscured on original price list.',
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirm'
            },
            {
              id: 'art-charms',
              name: 'Charms',
              priceZar: 20,
              unit: 'unit to be confirmed (per nail or per set)',
              note: 'Label partly obscured on original price list.',
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirm'
            },
            {
              id: 'art-chrome',
              name: 'Chrome',
              priceZar: 50,
              unit: 'unit to be confirmed (per nail or per set)',
              note: 'Label partly obscured on original price list.',
              status: 'VERIFIED',
              source: 'pricelist-nails.jpg',
              flag: 'confirm'
            }
          ]
        }
      ]
    },
    {
      id: 'hair',
      title: 'Hair',
      subtitle: 'Pricing by hair length',
      status: 'VERIFIED',
      source: 'pricelist-hair.jpg, services.jpg',
      specialNotice: {
        text: 'Original list gives prices by length without naming the exact service (e.g. wash & blow-dry or straightening) — confirm exact service.',
        status: 'VERIFIED',
        source: 'pricelist-hair.jpg',
        flag: 'confirm'
      },
      groups: [
        {
          id: 'hair-lengths',
          name: 'Hair Services',
          status: 'VERIFIED',
          source: 'pricelist-hair.jpg',
          items: [
            {
              id: 'hair-short',
              name: 'Short hair',
              priceZar: 70,
              unit: null,
              note: 'Exact hair treatment to be confirmed.',
              status: 'VERIFIED',
              source: 'pricelist-hair.jpg',
              flag: 'confirm'
            },
            {
              id: 'hair-long',
              name: 'Long hair',
              priceZar: 90,
              unit: null,
              note: 'Exact hair treatment to be confirmed.',
              status: 'VERIFIED',
              source: 'pricelist-hair.jpg',
              flag: 'confirm'
            },
            {
              id: 'hair-xtralong',
              name: 'Xtralong hair',
              priceZar: 200,
              unit: null,
              note: 'Exact hair treatment to be confirmed.',
              status: 'VERIFIED',
              source: 'pricelist-hair.jpg',
              flag: 'confirm'
            },
            {
              id: 'hair-pensioner',
              name: 'Pensioner',
              priceZar: 100,
              unit: null,
              note: 'Meaning and eligibility to be confirmed.',
              status: 'VERIFIED',
              source: 'pricelist-hair.jpg',
              flag: 'confirm'
            }
          ]
        }
      ]
    },
    {
      id: 'brows-lashes',
      title: 'Brows & Lashes',
      subtitle: 'Framing for eyes & brows',
      status: 'VERIFIED',
      source: 'sign.jpg, services.jpg',
      groups: [
        {
          id: 'brows-lashes-items',
          name: 'Brows & Lashes',
          status: 'VERIFIED',
          source: 'sign.jpg, services.jpg',
          items: [
            {
              id: 'brows',
              name: 'Brows',
              priceZar: null,
              priceText: 'Price on request, ask on WhatsApp',
              note: null,
              status: 'VERIFIED',
              source: 'sign.jpg, services.jpg',
              flag: 'confirm'
            },
            {
              id: 'lashes',
              name: 'Lashes',
              priceZar: null,
              priceText: 'Price on request, ask on WhatsApp',
              note: 'Appears on the painted shopfront sign; omitted on services card — confirm if currently offered.',
              status: 'VERIFIED',
              source: 'sign.jpg',
              flag: 'confirm'
            }
          ]
        }
      ]
    },
    {
      id: 'makeup',
      title: 'Makeup',
      subtitle: 'Occasion & everyday looks',
      status: 'VERIFIED',
      source: 'services.jpg',
      groups: [
        {
          id: 'makeup-items',
          name: 'Makeup',
          status: 'VERIFIED',
          source: 'services.jpg',
          items: [
            {
              id: 'makeup-service',
              name: 'Makeup',
              priceZar: null,
              priceText: 'Price on request, ask on WhatsApp',
              note: null,
              status: 'VERIFIED',
              source: 'services.jpg',
              flag: 'confirm'
            }
          ]
        }
      ]
    },
    {
      id: 'massage',
      title: 'Massage',
      subtitle: 'Relaxation & care',
      status: 'VERIFIED',
      source: 'services.jpg',
      groups: [
        {
          id: 'massage-items',
          name: 'Massage',
          status: 'VERIFIED',
          source: 'services.jpg',
          items: [
            {
              id: 'massage-service',
              name: 'Massage',
              priceZar: null,
              priceText: 'Price on request, ask on WhatsApp',
              note: null,
              status: 'VERIFIED',
              source: 'services.jpg',
              flag: 'confirm'
            }
          ]
        }
      ]
    }
  ];

  const HOUSE_CALLS = [
    {
      id: 'house-atlantis',
      area: 'Atlantis',
      feeZar: 40,
      status: 'VERIFIED',
      source: 'services.jpg',
      flag: 'confirmed'
    },
    {
      id: 'house-mamre',
      area: 'Mamre',
      feeZar: 60,
      status: 'VERIFIED',
      source: 'services.jpg',
      flag: 'confirmed'
    }
  ];

  const COPY_DECK = {
    previewBar: {
      text: 'Concept preview for Willows Beauty Salon. Items marked Demo are sample content.',
      status: 'DRAFT COPY'
    },
    hero: {
      eyebrow: { text: 'Atlantis, Western Cape · Appointments 2 days in advance', status: 'VERIFIED', source: 'sign.jpg, services.jpg' },
      headline: { text: 'Warm studio care for nails, hair, brows and beauty.', status: 'DRAFT COPY' },
      subhead: { text: 'Clear local pricing from R10 to R200, welcoming service in Atlantis, and convenient house calls to Atlantis and Mamre.', status: 'DRAFT COPY' },
      primaryCta: { text: 'Book on WhatsApp', status: 'DRAFT COPY' },
      secondaryCta: { text: 'See full price menu', status: 'DRAFT COPY' }
    },
    howBookingWorks: [
      {
        step: '01',
        title: 'Choose your treatments',
        body: 'Pick nails, hair, brows, lashes, makeup or massage, plus any nail-art add-ons.',
        status: 'DRAFT COPY'
      },
      {
        step: '02',
        title: 'Book at least 2 days ahead',
        body: 'Appointments are booked 2 days in advance so your studio or house-call slot is ready for you.',
        status: 'VERIFIED',
        source: 'sign.jpg'
      },
      {
        step: '03',
        title: 'Confirm via WhatsApp or call',
        body: 'Send your booking summary straight to 071 039 2095 on WhatsApp — no online payment needed.',
        status: 'VERIFIED',
        source: 'sign.jpg, services.jpg'
      }
    ],
    houseCallsSection: {
      heading: { text: 'Salon visits & local house calls', status: 'DRAFT COPY' },
      lead: { text: 'Visit Willows Beauty Salon in Atlantis or book a mobile appointment at home in Atlantis (+R40) or Mamre (+R60).', status: 'VERIFIED', source: 'services.jpg' }
    },
    about: {
      heading: { text: 'About Willows Beauty Salon', status: 'VERIFIED', source: 'sign.jpg' },
      draftParagraph: {
        text: 'Willows Beauty Salon brings approachable, neat beauty treatments to Atlantis and neighbouring Mamre — from everyday gel manicures and hair styling to brows, makeup and massage, with honest pricing and bookings made two days ahead.',
        status: 'DRAFT COPY'
      },
      demoStoryNote: {
        title: 'Sample studio story (replace with owner words)',
        text: 'Add a short welcome note in your own voice here — what you enjoy creating most, your favourite nail sets, and what clients can expect when they walk through your door.',
        status: 'DEMO'
      }
    },
    bookingBanner: {
      text: 'Demo booking: your request opens WhatsApp, nothing is saved.',
      status: 'DRAFT COPY'
    }
  };

  const DEMO_DATA = {
    hours: {
      status: 'DEMO',
      label: 'Sample opening hours (to be confirmed with client)',
      rows: [
        { day: 'Tuesday – Friday', time: '09:00 – 17:30' },
        { day: 'Saturday', time: '08:30 – 16:00' },
        { day: 'Sunday & Monday', time: 'By arrangement' }
      ]
    },
    location: {
      status: 'DEMO',
      streetPlaceholder: 'Atlantis, Western Cape (exact street address to be confirmed)',
      mapPlaceholderNote: 'Sample Atlantis area pin — replace with confirmed street address and Google Maps link.'
    },
    timeSlots: {
      status: 'DEMO',
      label: 'Demo availability',
      slots: ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']
    },
    gallery: {
      status: 'DEMO',
      swapNote: 'Sample studio artwork placeholders — replace with consented client photos in assets/gallery/.',
      items: [
        {
          id: 'gal-1',
          title: 'Gel Hand & French Tips',
          caption: 'Clean blush base with crisp white tips',
          motif: 'nails',
          imageSrc: '/assets/aistudio/French_tip_nails_2a5dd8ed_2K_6fe5f9af.jpg',
          swapPath: '/assets/aistudio/French_tip_nails_2a5dd8ed_2K_6fe5f9af.jpg',
          status: 'DEMO'
        },
        {
          id: 'gal-2',
          title: 'Rubber Base & Chrome',
          caption: 'Structured overlay with luminous chrome sheen',
          motif: 'chrome',
          imageSrc: '/assets/aistudio/Rubber_base_and_chrome_overlay_25e5c5fc_2K_4c58c9f2.jpg',
          swapPath: '/assets/aistudio/Rubber_base_and_chrome_overlay_25e5c5fc_2K_4c58c9f2.jpg',
          status: 'DEMO'
        },
        {
          id: 'gal-3',
          title: 'Silk Press & Length Finish',
          caption: 'Smooth glossy finish across short to xtralong hair',
          motif: 'hair',
          imageSrc: '/assets/aistudio/Silk_press_and_length_finish_6c72e4a5_2K_ab8df523.jpg',
          swapPath: '/assets/aistudio/Silk_press_and_length_finish_6c72e4a5_2K_ab8df523.jpg',
          status: 'DEMO'
        },
        {
          id: 'gal-4',
          title: 'Brows & Soft Lashes',
          caption: 'Clean brow shaping and natural-looking lash framing',
          motif: 'brows',
          imageSrc: '/assets/aistudio/Brows_and_lashes_shaping_9ba4ee0d_2K_0445fbe0.jpg',
          swapPath: '/assets/aistudio/Brows_and_lashes_shaping_9ba4ee0d_2K_0445fbe0.jpg',
          status: 'DEMO'
        },
        {
          id: 'gal-5',
          title: 'Gel Pedicure Care',
          caption: 'Neat gel toes and full pedicure pamper',
          motif: 'pedi',
          imageSrc: '/assets/aistudio/Gel_pedicure_care_a8facef8_2K_eecaccb4.jpg',
          swapPath: '/assets/aistudio/Gel_pedicure_care_a8facef8_2K_eecaccb4.jpg',
          status: 'DEMO'
        },
        {
          id: 'gal-6',
          title: 'Occasion Makeup & Glow',
          caption: 'Soft-glam look for events in Atlantis & Mamre',
          motif: 'makeup',
          imageSrc: '/assets/aistudio/Occasion_makeup_soft-glam_look_e7947ec6_2K_b912f139.jpg',
          swapPath: '/assets/aistudio/Occasion_makeup_soft-glam_look_e7947ec6_2K_b912f139.jpg',
          status: 'DEMO'
        }
      ]
    },
    testimonials: {
      status: 'DEMO',
      items: [
        {
          id: 'test-1',
          name: 'Chandre V.',
          area: 'Atlantis',
          service: 'Rubber base overlay + French',
          quote: 'Sample review: Neat work, friendly atmosphere and clear pricing with no surprises.',
          status: 'DEMO'
        },
        {
          id: 'test-2',
          name: 'Bianca M.',
          area: 'Mamre',
          service: 'House call — Gel pedicure',
          quote: 'Sample review: Booking a Mamre house call on WhatsApp was quick and easy.',
          status: 'DEMO'
        },
        {
          id: 'test-3',
          name: 'Tasha K.',
          area: 'Atlantis',
          service: 'Long hair & Brows',
          quote: 'Sample review: Lovely local studio — my hair and brows looked neat for the weekend.',
          status: 'DEMO'
        }
      ]
    },
    faqs: [
      {
        id: 'faq-1',
        question: 'How far in advance do I need to book?',
        answer: 'Appointments must be booked at least 2 days in advance so your time slot can be confirmed on WhatsApp or by phone (071 039 2095).',
        status: 'VERIFIED',
        source: 'sign.jpg'
      },
      {
        id: 'faq-2',
        question: 'Do you do house calls outside the salon?',
        answer: 'Yes — house calls are available in Atlantis (R40 call-out fee) and Mamre (R60 call-out fee).',
        status: 'VERIFIED',
        source: 'services.jpg'
      },
      {
        id: 'faq-3',
        question: 'How do I get a price for Makeup, Brows, Lashes or Massage?',
        answer: 'Those services are priced on request. Select them in the booking builder or message 071 039 2095 on WhatsApp for a direct quote.',
        status: 'VERIFIED',
        source: 'services.jpg'
      },
      {
        id: 'faq-4',
        question: 'Sample: Do I need to pay a deposit to secure my booking?',
        answer: 'Sample answer (policy to be confirmed): Ask on WhatsApp when confirming your slot whether a booking deposit is needed.',
        status: 'DEMO'
      },
      {
        id: 'faq-5',
        question: 'Sample: What if I need to reschedule or cancel?',
        answer: 'Sample answer (policy to be confirmed): Message 071 039 2095 on WhatsApp as early as possible if your plans change.',
        status: 'DEMO'
      },
      {
        id: 'faq-6',
        question: 'Sample: How should I prepare for my nail or hair appointment?',
        answer: 'Sample answer (policy to be confirmed): Arrive with clean nails or hair if advised on WhatsApp when your booking is confirmed.',
        status: 'DEMO'
      }
    ]
  };

  /**
   * Helper to look up any service item by ID directly from SERVICE_CATEGORIES.
   * Ensures prices are never retyped anywhere in the codebase or social pack.
   * @param {string} id
   * @returns {object|null}
   */
  function findServiceById(id) {
    for (let c = 0; c < SERVICE_CATEGORIES.length; c++) {
      const cat = SERVICE_CATEGORIES[c];
      for (let g = 0; g < cat.groups.length; g++) {
        const grp = cat.groups[g];
        for (let i = 0; i < grp.items.length; i++) {
          if (grp.items[i].id === id) {
            return {
              categoryId: cat.id,
              categoryTitle: cat.title,
              groupId: grp.id,
              groupName: grp.name,
              item: grp.items[i]
            };
          }
        }
      }
    }
    return null;
  }

  /**
   * Formats a service price directly from SERVICE_CATEGORIES so social templates never duplicate numbers.
   * @param {string} id
   * @returns {string}
   */
  function formatPriceById(id) {
    const found = findServiceById(id);
    if (!found) return 'Price on request';
    if (typeof found.item.priceZar === 'number') {
      return 'R' + found.item.priceZar;
    }
    return found.item.priceText || 'Price on request, ask on WhatsApp';
  }

  const atlantisFee = 'R' + HOUSE_CALLS[0].feeZar;
  const mamreFee = 'R' + HOUSE_CALLS[1].feeZar;

  const SOCIAL_PACK = {
    sizes: [
      { id: 'ig-feed', label: 'IG Feed Portrait', width: 1080, height: 1350, safeMargin: { top: 96, right: 88, bottom: 112, left: 88 } },
      { id: 'ig-square', label: 'IG Square / Carousel', width: 1080, height: 1080, safeMargin: { top: 88, right: 88, bottom: 88, left: 88 } },
      { id: 'story-reel', label: 'Story / Reel Cover / WA Status', width: 1080, height: 1920, safeMargin: { top: 250, right: 84, bottom: 280, left: 84 } },
      { id: 'fb-post', label: 'Facebook Post', width: 1200, height: 630, safeMargin: { top: 64, right: 84, bottom: 64, left: 84 } },
      { id: 'fb-cover', label: 'Facebook Cover', width: 820, height: 312, safeMargin: { top: 36, right: 72, bottom: 36, left: 72 } },
      { id: 'profile-pic', label: 'Profile Picture', width: 1080, height: 1080, safeMargin: { top: 180, right: 180, bottom: 180, left: 180 } },
      { id: 'highlight-cover', label: 'IG Highlight Cover', width: 1080, height: 1920, safeMargin: { top: 320, right: 180, bottom: 320, left: 180 } }
    ],
    highlights: [
      { id: 'hl-nails', label: 'Nails', motif: 'nail-polish' },
      { id: 'hl-hair', label: 'Hair', motif: 'hair-comb' },
      { id: 'hl-brows', label: 'Brows & Lashes', motif: 'eye-lash' },
      { id: 'hl-prices', label: 'Prices', motif: 'price-tag' },
      { id: 'hl-housecalls', label: 'House Calls', motif: 'home-pin' },
      { id: 'hl-book', label: 'Book', motif: 'whatsapp-cal' }
    ],
    templates: [
      { id: 'spotlight-nails', name: 'Service Spotlight: Nails', format: 'ig-feed', theme: 'blush', containsDemo: true },
      { id: 'spotlight-hair', name: 'Service Spotlight: Hair', format: 'ig-feed', theme: 'charcoal-amber', containsDemo: true },
      { id: 'spotlight-brows-lashes', name: 'Service Spotlight: Brows & Lashes', format: 'ig-feed', theme: 'blush', containsDemo: true },
      { id: 'spotlight-makeup', name: 'Service Spotlight: Makeup', format: 'ig-feed', theme: 'emerald', containsDemo: true },
      { id: 'spotlight-massage', name: 'Service Spotlight: Massage', format: 'ig-feed', theme: 'emerald', containsDemo: true },
      { id: 'menu-nails', name: 'Nails Price Menu', format: 'ig-feed', theme: 'ink-sunflower', containsDemo: false },
      { id: 'menu-hair', name: 'Hair Price Menu', format: 'ig-feed', theme: 'charcoal-amber', containsDemo: false },
      { id: 'menu-nail-art', name: 'Nail Art Menu', format: 'ig-square', theme: 'ink-sunflower', containsDemo: false },
      { id: 'promo-house-calls', name: 'House Calls Promo', format: 'ig-feed', theme: 'emerald', containsDemo: false },
      { id: 'promo-pensioner', name: 'Pensioner Special', format: 'ig-square', theme: 'blush', containsDemo: false },
      { id: 'frame-before-after', name: 'Before / After Frame', format: 'ig-feed', theme: 'blush', containsDemo: true },
      { id: 'tip-card', name: 'Aftercare Tip Card', format: 'ig-square', theme: 'emerald', containsDemo: false },
      { id: 'testimonial', name: 'Client Review Card', format: 'ig-square', theme: 'blush', containsDemo: true },
      { id: 'booking-reminder', name: 'Booking Reminder (2 Days Ahead)', format: 'story-reel', theme: 'plum', containsDemo: false },
      { id: 'open-slots', name: 'Open Slots This Week', format: 'story-reel', theme: 'blush', containsDemo: true },
      { id: 'new-offer', name: 'New Offer / Special Spotlight', format: 'ig-feed', theme: 'plum', containsDemo: false },
      { id: 'meet-studio', name: 'Meet the Studio', format: 'ig-feed', theme: 'blush', containsDemo: true },
      { id: 'faq-card', name: 'FAQ Carousel / Card', format: 'ig-square', theme: 'emerald', containsDemo: false },
      { id: 'thank-you', name: 'Thank You Card', format: 'ig-square', theme: 'blush', containsDemo: false },
      { id: 'story-poll', name: 'Story Poll', format: 'story-reel', theme: 'blush', containsDemo: false },
      { id: 'story-this-or-that', name: 'Story This or That', format: 'story-reel', theme: 'emerald', containsDemo: false },
      { id: 'story-quiz', name: 'Story Quiz', format: 'story-reel', theme: 'plum', containsDemo: false },
      { id: 'story-countdown', name: 'Story Countdown', format: 'story-reel', theme: 'plum', containsDemo: true },
      { id: 'giveaway', name: 'Community Giveaway Frame', format: 'ig-square', theme: 'blush', containsDemo: true },
      { id: 'fb-post-welcome', name: 'Facebook Landscape Post', format: 'fb-post', theme: 'blush', containsDemo: false },
      { id: 'fb-cover-banner', name: 'Facebook Page Cover', format: 'fb-cover', theme: 'emerald', containsDemo: false },
      { id: 'profile-avatar', name: 'Profile Picture Avatar', format: 'profile-pic', theme: 'blush', containsDemo: false }
    ],
    reels: [
      {
        id: 'reel-1',
        title: 'Clean Gel Transformation',
        format: 'Transformation',
        durationSec: 15,
        equipment: 'Phone camera in natural window light',
        coverTemplate: 'spotlight-nails',
        shots: [
          { time: '0:00–0:03', shot: 'Bare prepped nails over a clean towel (hands only, no faces needed)', onScreenText: 'Before: ready for a fresh set' },
          { time: '0:03–0:07', shot: 'Quick brush stroke of base or colour coat', onScreenText: 'Prepping & building clean structure' },
          { time: '0:07–0:11', shot: 'Top coat gloss reveal under warm light', onScreenText: 'Gel hand (' + formatPriceById('gel-hand') + ') or Rubber base (' + formatPriceById('rubber-base-overlay') + ')' },
          { time: '0:11–0:15', shot: 'Slow hand turn showing finished shine', onScreenText: 'Book 2 days ahead · WhatsApp 071 039 2095' }
        ]
      },
      {
        id: 'reel-2',
        title: 'Chrome & French Detail Close-Up',
        format: 'Process Close-Up',
        durationSec: 12,
        equipment: 'Phone propped on cup/stand, macro zoom',
        coverTemplate: 'menu-nail-art',
        shots: [
          { time: '0:00–0:03', shot: 'Close-up of fine brush drawing French tip or rubbing chrome powder', onScreenText: 'The details make the set' },
          { time: '0:03–0:08', shot: 'Tap away excess dust and show mirror finish', onScreenText: 'French ' + formatPriceById('art-french') + ' · Chrome ' + formatPriceById('art-chrome') + ' · Charms ' + formatPriceById('art-charms') },
          { time: '0:08–0:12', shot: 'Finished 5-finger showcase', onScreenText: 'Willows Beauty Salon · Atlantis' }
        ]
      },
      {
        id: 'reel-3',
        title: '3 Quick Nail Aftercare Tips',
        format: '3 Quick Tips',
        durationSec: 18,
        equipment: 'Phone handheld or propped by mirror',
        coverTemplate: 'tip-card',
        shots: [
          { time: '0:00–0:04', shot: 'Point gently to tidy cuticles on finished gel hand', onScreenText: '3 easy ways to help your gel last' },
          { time: '0:04–0:09', shot: 'Show putting on dishwashing gloves or using lotion', onScreenText: '1. Wear gloves for dishes & cleaning' },
          { time: '0:09–0:14', shot: 'Show gentle hand care (no picking)', onScreenText: '2. Never peel lifted gel — book a soak-off' },
          { time: '0:14–0:18', shot: 'Wave finished nails toward camera', onScreenText: '3. Book 2 days ahead on 071 039 2095' }
        ]
      },
      {
        id: 'reel-4',
        title: 'Transparent Price Menu Reveal',
        format: 'Price Reveal',
        durationSec: 14,
        equipment: 'Phone over clean blush tabletop with salon menu card',
        coverTemplate: 'menu-nails',
        shots: [
          { time: '0:00–0:04', shot: 'Tap fingers over printed nails & hair card', onScreenText: 'Honest local prices in Atlantis' },
          { time: '0:04–0:09', shot: 'Pan across Nails & Hair price highlights', onScreenText: 'Gel toes ' + formatPriceById('gel-toes') + ' · Gel hand ' + formatPriceById('gel-hand') + ' · Hair from ' + formatPriceById('hair-short') },
          { time: '0:09–0:14', shot: 'Show house call note for Atlantis & Mamre', onScreenText: 'House calls: Atlantis ' + atlantisFee + ' · Mamre ' + mamreFee }
        ]
      },
      {
        id: 'reel-5',
        title: 'Setting Up for Clients Today',
        format: 'Day in the Studio',
        durationSec: 16,
        equipment: 'Phone propped near arched window / station',
        coverTemplate: 'meet-studio',
        shots: [
          { time: '0:00–0:04', shot: 'Wiping down nail table and laying out clean brushes', onScreenText: 'Morning prep at Willows' },
          { time: '0:04–0:09', shot: 'Lining up gel bottles & clean towels', onScreenText: 'Ready for today’s confirmed slots' },
          { time: '0:09–0:13', shot: 'Turning toward window light with coffee/tea', onScreenText: 'Appointments 2 days in advance' },
          { time: '0:13–0:16', shot: 'Hand holding WhatsApp booking note', onScreenText: 'WhatsApp or call 071 039 2095' }
        ]
      }
    ],
    calendar: [
      {
        day: 1,
        platforms: 'Instagram, Facebook, WhatsApp Status',
        format: 'Carousel (3 slides)',
        pillar: 'Services',
        hook: 'Meet Willows Beauty Salon — clear local pricing in Atlantis.',
        caption: 'Welcome to Willows Beauty Salon in Atlantis. Whether you are booking gel nails, hair styling, brows, makeup or a relaxing massage, everything starts with honest local prices and friendly studio care. Appointments are booked 2 days in advance. WhatsApp or call 071 039 2095.',
        hashtags: ['#AtlantisWesternCape', '#WillowsBeautySalon', '#WestCoastBeauty', '#GelNailsAtlantis', '#AtlantisHair', '#CapeTownBeauty', '#LocalSalonSA', '#Mamre'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Slide 1: Blush arched-frame studio welcome; Slide 2: Verified Nails & Hair price highlights; Slide 3: Booking 2 days ahead CTA.',
        postingTime: '09:00',
        content_status: 'VERIFIED + DRAFT COPY',
        templateId: 'meet-studio'
      },
      {
        day: 2,
        platforms: 'Instagram, WhatsApp Status',
        format: 'Feed Graphic',
        pillar: 'Services',
        hook: 'Nails Special menu: R100 to R200.',
        caption: 'Your Nails price guide in black and botanical white: Gel toes ' + formatPriceById('gel-toes') + ', Gel hand ' + formatPriceById('gel-hand') + ', Rubber base overlay ' + formatPriceById('rubber-base-overlay') + ', Soft gel tip ' + formatPriceById('soft-gel-tip') + ', Acrylic ' + formatPriceById('acrylic') + ', and Gel pedicure ' + formatPriceById('gel-pedicure') + '. Book 2 days ahead — WhatsApp or call 071 039 2095.',
        hashtags: ['#AtlantisNails', '#GelNailsSA', '#RubberBaseNails', '#GelPedicure', '#AtlantisWesternCape', '#WestCoastNails', '#NailMenu', '#BeautyAtlantis'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Ink-black Nails Price Menu card with white sunflower line art and crisp tabular R prices.',
        postingTime: '11:30',
        content_status: 'VERIFIED',
        templateId: 'menu-nails'
      },
      {
        day: 3,
        platforms: 'Instagram Story, WhatsApp Status',
        format: 'Story Poll',
        pillar: 'Engagement',
        hook: 'French tips or mirror chrome for your next set?',
        caption: 'Which nail finish are you wearing next? French (' + formatPriceById('art-french') + ') or Chrome (' + formatPriceById('art-chrome') + ')? Tap your pick and book your slot 2 days ahead on WhatsApp or call 071 039 2095.',
        hashtags: ['#FrenchTips', '#ChromeNails', '#AtlantisNails', '#NailArtSA', '#WestCoastBeauty', '#GelManicure'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Blush-and-plum Story Poll frame with large tappable A/B stickers inside the safe zone.',
        postingTime: '17:30',
        content_status: 'VERIFIED + DRAFT COPY',
        templateId: 'story-poll'
      },
      {
        day: 4,
        platforms: 'Instagram, Facebook',
        format: 'Reel (15s)',
        pillar: 'Behind the Scenes',
        hook: 'Watch a fresh gel set come together.',
        caption: 'From bare prep to glossy top coat. Gel hand is ' + formatPriceById('gel-hand') + ' and Rubber base overlay is ' + formatPriceById('rubber-base-overlay') + '. Remember to book 2 days in advance — WhatsApp or call 071 039 2095.',
        hashtags: ['#GelNailsProcess', '#AtlantisBeauty', '#NailTransformation', '#RubberBaseOverlay', '#WestCoastSalon', '#CleanManicure'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Phone-shot 15s hands-only transformation reel using Reel 1 shot list and Nail Spotlight cover.',
        postingTime: '12:30',
        content_status: 'VERIFIED + DRAFT COPY',
        templateId: 'spotlight-nails'
      },
      {
        day: 5,
        platforms: 'Instagram, Facebook, WhatsApp Status',
        format: 'Feed Graphic',
        pillar: 'Local and Community',
        hook: 'Prefer to stay home? We come to Atlantis & Mamre.',
        caption: 'House calls available when you would rather get pampered at home: Atlantis ' + atlantisFee + ' call-out fee, Mamre ' + mamreFee + ' call-out fee. Book at least 2 days ahead — WhatsApp or call 071 039 2095.',
        hashtags: ['#Atlantis', '#Mamre', '#MobileBeautySA', '#WestCoastCommunity', '#HouseCallsAtlantis', '#MamreBeauty', '#LocalBusinessSA'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Deep emerald House Calls card with warm sand accents clearly listing Atlantis R40 and Mamre R60.',
        postingTime: '09:30',
        content_status: 'VERIFIED',
        templateId: 'promo-house-calls'
      },
      {
        day: 6,
        platforms: 'Instagram, WhatsApp Status',
        format: 'Square Graphic',
        pillar: 'Education and Aftercare',
        hook: '3 simple habits that keep gel looking neat.',
        caption: 'Simple aftercare makes every gel set last longer: wear gloves for dishes, moisturise your hands daily, and never peel lifted gel off the nail plate. Ready for a fresh set? WhatsApp or call 071 039 2095 (book 2 days ahead).',
        hashtags: ['#NailCareTips', '#GelNailAftercare', '#AtlantisNails', '#HealthyNails', '#BeautyTipsSA', '#WillowsBeautySalon'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Deep emerald botanical tip card with numbered 1-2-3 rules and willow-leaf motif.',
        postingTime: '16:00',
        content_status: 'DRAFT COPY',
        templateId: 'tip-card'
      },
      {
        day: 7,
        platforms: 'Instagram, Facebook',
        format: 'Feed Graphic',
        pillar: 'Services',
        hook: 'Hair pricing by length — simple and clear.',
        caption: 'Hair appointments priced clearly by length: Short ' + formatPriceById('hair-short') + ', Long ' + formatPriceById('hair-long') + ', Xtralong ' + formatPriceById('hair-xtralong') + ', and Pensioner ' + formatPriceById('hair-pensioner') + '. Message us to check your hair service and book 2 days ahead — WhatsApp or call 071 039 2095.',
        hashtags: ['#AtlantisHair', '#HairStylingSA', '#WestCoastHair', '#PensionerSpecial', '#AtlantisSalon', '#MamreHair'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Charcoal and warm amber Hair Price Menu card listing Short R70, Long R90, Xtralong R200, Pensioner R100.',
        postingTime: '10:00',
        content_status: 'VERIFIED',
        templateId: 'menu-hair'
      },
      {
        day: 8,
        platforms: 'Instagram Story, WhatsApp Status',
        format: 'Story Open Slots',
        pillar: 'Offers and Booking Drives',
        hook: 'Planning your week? Remember our 2-day rule.',
        caption: 'Sample slot board: We book appointments 2 days in advance so every client gets unhurried care. Message with your preferred day and service — WhatsApp or call 071 039 2095.',
        hashtags: ['#BookAhead', '#AtlantisSalon', '#WhatsAppBooking', '#WestCoastBeauty', '#WillowsBeautySalon'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Blush vertical Story card showing sample slot lines marked "Sample" outside the safe zone.',
        postingTime: '08:30',
        content_status: 'DEMO',
        templateId: 'open-slots'
      },
      {
        day: 9,
        platforms: 'Instagram, Facebook',
        format: 'Square Graphic',
        pillar: 'Social Proof',
        hook: 'Kind words from a local client (Sample).',
        caption: 'Sample review placeholder: "Neat work, friendly atmosphere and clear pricing with no surprises." Replace with a real consented client review before posting. WhatsApp or call 071 039 2095.',
        hashtags: ['#ClientLove', '#AtlantisBeauty', '#Mamre', '#SupportLocalSA', '#WillowsBeautySalon'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Blush arched testimonial card with plum serif quote and "Sample" mark outside safe zone.',
        postingTime: '13:00',
        content_status: 'DEMO',
        templateId: 'testimonial'
      },
      {
        day: 10,
        platforms: 'Instagram, Facebook',
        format: 'Reel (12s)',
        pillar: 'Services',
        hook: 'Nail art add-ons starting from R10.',
        caption: 'Add a little shine or detail to any manicure: Other art ' + formatPriceById('art-other') + ', Charms ' + formatPriceById('art-charms') + ', French ' + formatPriceById('art-french') + ', Chrome ' + formatPriceById('art-chrome') + '. Ask on WhatsApp to confirm per-nail or full-set details — WhatsApp or call 071 039 2095.',
        hashtags: ['#NailArtAtlantis', '#NailCharms', '#ChromeNailsSA', '#FrenchManicure', '#AffordableBeauty', '#WestCoastNails'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Reel 2 close-up brush & chrome powder video with Nail Art Menu cover.',
        postingTime: '17:00',
        content_status: 'VERIFIED + DRAFT COPY',
        templateId: 'menu-nail-art'
      },
      {
        day: 11,
        platforms: 'Instagram, Facebook, WhatsApp Status',
        format: 'Feed Graphic',
        pillar: 'Services',
        hook: 'Brows, Lashes, Makeup & Massage — ask for your quote.',
        caption: 'Getting ready for an event or just need time to unwind? Ask us on WhatsApp for tailored pricing on Brows, Lashes, Makeup and Massage. Book 2 days ahead — WhatsApp or call 071 039 2095.',
        hashtags: ['#AtlantisMakeup', '#BrowsAtlantis', '#MassageAtlantis', '#WestCoastBeauty', '#EventMakeupSA', '#SelfCareAtlantis'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Emerald & sand spotlight card with eye/lash line art and "Price on request on WhatsApp" copy.',
        postingTime: '11:00',
        content_status: 'VERIFIED + DRAFT COPY',
        templateId: 'spotlight-makeup'
      },
      {
        day: 12,
        platforms: 'Instagram Story, WhatsApp Status',
        format: 'Story Quiz',
        pillar: 'Engagement',
        hook: 'Quick quiz: How many days ahead should you book?',
        caption: 'How many days in advance do we take bookings at Willows Beauty Salon? A) Same hour  B) 2 days ahead  C) 2 months ahead. Answer: B — 2 days in advance! WhatsApp or call 071 039 2095.',
        hashtags: ['#AtlantisCommunity', '#BeautyQuiz', '#WillowsBeautySalon', '#BookAhead', '#WestCoastSA'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Deep plum Story Quiz frame with 3 clean option bars inside safe zone.',
        postingTime: '18:00',
        content_status: 'VERIFIED',
        templateId: 'story-quiz'
      },
      {
        day: 13,
        platforms: 'Instagram, Facebook',
        format: 'Square Graphic',
        pillar: 'Education and Aftercare',
        hook: 'Answers to your top booking questions.',
        caption: 'How far ahead do I book? 2 days in advance. Do you travel? Yes — Atlantis (' + atlantisFee + ') and Mamre (' + mamreFee + '). How do I confirm? Message or call 071 039 2095 on WhatsApp.',
        hashtags: ['#SalonFAQ', '#AtlantisBeauty', '#MamreHouseCalls', '#WhatsAppBooking', '#WestCoastBeauty'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Emerald FAQ square card with hairline dividers and clear Q&A pairs.',
        postingTime: '10:30',
        content_status: 'VERIFIED',
        templateId: 'faq-card'
      },
      {
        day: 14,
        platforms: 'Instagram, Facebook, WhatsApp Status',
        format: 'Reel (16s)',
        pillar: 'Behind the Scenes',
        hook: 'Morning setup at Willows Beauty Salon.',
        caption: 'Thank you for supporting a local Atlantis salon. Fresh towels, clean tools, and warm care waiting for your next visit. Book 2 days ahead — WhatsApp or call 071 039 2095.',
        hashtags: ['#AtlantisSmallBusiness', '#WillowsBeautySalon', '#SupportLocalWesternCape', '#Mamre', '#WestCoastLiving', '#ThankYouClients'],
        cta: 'WhatsApp or call 071 039 2095',
        visualBrief: 'Reel 5 studio morning prep + Thank You card end-frame.',
        postingTime: '09:00',
        content_status: 'DRAFT COPY',
        templateId: 'thank-you'
      }
    ],
    extras: {
      instagramBio: 'Willows Beauty Salon | Atlantis, Western Cape\nNails · Hair · Brows · Lashes · Makeup · Massage\nHouse calls: Atlantis (' + atlantisFee + ') & Mamre (' + mamreFee + ')\nBook 2 days ahead — WhatsApp/Call ' + CONTACT.phoneDisplay,
      instagramLinkText: 'View Prices & Book on WhatsApp (071 039 2095)',
      facebookAbout: 'Willows Beauty Salon in Atlantis, Western Cape offers gel nails, rubber base overlays, soft gel tips, acrylic, pedicures, nail art, hair services, brows, lashes, makeup and massage, plus house calls in Atlantis (' + atlantisFee + ') and Mamre (' + mamreFee + '). Appointments are booked 2 days in advance via WhatsApp or phone on ' + CONTACT.phoneDisplay + '.',
      whatsappBusiness: {
        greeting: 'Hi! Welcome to Willows Beauty Salon in Atlantis. Tell us which service you would like (nails, hair, brows, lashes, makeup or massage), whether you want a salon visit or house call (Atlantis ' + atlantisFee + ' / Mamre ' + mamreFee + '), and a date at least 2 days ahead.',
        away: 'Thank you for messaging Willows Beauty Salon! We are currently with a client or closed. Please leave your service, preferred date (at least 2 days ahead) and area, and we will reply as soon as we are free.',
        quickReplies: [
          { shortcut: '/prices', text: 'Nails: Gel hand ' + formatPriceById('gel-hand') + ', Rubber base ' + formatPriceById('rubber-base-overlay') + ', Soft gel tip ' + formatPriceById('soft-gel-tip') + ', Acrylic ' + formatPriceById('acrylic') + ', Gel toes ' + formatPriceById('gel-toes') + ', Gel pedi ' + formatPriceById('gel-pedicure') + '. Hair: Short ' + formatPriceById('hair-short') + ', Long ' + formatPriceById('hair-long') + ', Xtralong ' + formatPriceById('hair-xtralong') + ', Pensioner ' + formatPriceById('hair-pensioner') + '. House calls: Atlantis ' + atlantisFee + ', Mamre ' + mamreFee + '.' },
          { shortcut: '/book2days', text: 'All appointments are booked at least 2 days in advance. Which date from 2 days ahead onwards works best for you?' },
          { shortcut: '/housecall', text: 'We offer house calls in Atlantis (' + atlantisFee + ') and Mamre (' + mamreFee + '). Please share your street address once your slot is confirmed.' },
          { shortcut: '/quote', text: 'Brows, Lashes, Makeup and Massage are priced on request. Tell us a little about what you are looking for and we will send your quote!' }
        ],
        bookingConfirmation: 'Hi [Name], your appointment at Willows Beauty Salon is confirmed for [Date] at [Time] for [Services] ([Visit Type]). Message 071 039 2095 if anything changes!',
        bookingReminder: 'Hi [Name], just a friendly reminder about your Willows Beauty Salon appointment tomorrow at [Time] for [Services]. See you soon!',
        reviewRequest: 'Hi [Name], thank you for visiting Willows Beauty Salon! If you loved your [Service], we would love a short message or photo you are happy for us to share.'
      },
      captionBank: [
        '1. Fresh gel hand (' + formatPriceById('gel-hand') + ') ready for the week ahead. Book 2 days ahead: 071 039 2095.',
        '2. Structured rubber base overlay (' + formatPriceById('rubber-base-overlay') + ') for clean everyday strength. WhatsApp 071 039 2095.',
        '3. Soft gel tips (' + formatPriceById('soft-gel-tip') + ') — neat length without the fuss. Book 2 days in advance.',
        '4. Classic acrylic sets (' + formatPriceById('acrylic') + ') done in a calm, friendly Atlantis space.',
        '5. Sandal season ready with gel toes (' + formatPriceById('gel-toes') + '). WhatsApp 071 039 2095.',
        '6. Treat your feet to a full gel pedicure (' + formatPriceById('gel-pedicure') + '). Book 2 days ahead.',
        '7. Crisp French tips (' + formatPriceById('art-french') + ') never go out of style.',
        '8. Subtle shimmer or bold mirror chrome (' + formatPriceById('art-chrome') + ') — ask on WhatsApp.',
        '9. Nail art add-ons from ' + formatPriceById('art-other') + ' and charms ' + formatPriceById('art-charms') + ' to personalise your set.',
        '10. Short hair appointments at ' + formatPriceById('hair-short') + ' — message 071 039 2095 to book.',
        '11. Long hair care at ' + formatPriceById('hair-long') + ' — book your slot 2 days in advance.',
        '12. Xtralong hair styling at ' + formatPriceById('hair-xtralong') + ' — WhatsApp 071 039 2095.',
        '13. Pensioner hair rate available at ' + formatPriceById('hair-pensioner') + ' — ask on WhatsApp for details.',
        '14. Staying home in Atlantis? Add a house call for ' + atlantisFee + '.',
        '15. Live in Mamre? We travel to you for a ' + mamreFee + ' house-call fee.',
        '16. Appointments are booked 2 days in advance so every guest gets unhurried attention.',
        '17. Getting ready for an event? Ask on WhatsApp for a custom Makeup quote.',
        '18. Neat brows frame the whole face — message 071 039 2095 for current pricing.',
        '19. Need time to breathe? Ask about our Massage appointments on WhatsApp.',
        '20. Tip: Wear gloves when washing dishes to keep your gel top coat glossy.',
        '21. Tip: Never pull or pick off gel polish — book a gentle removal instead.',
        '22. Tip: Hydrate hands and cuticles daily after your manicure.',
        '23. Tip: Share a screenshot of your nail inspo when you message 071 039 2095.',
        '24. Tip: Planning a weekend look? Message by Wednesday so we meet the 2-day rule.',
        '25. Warm studio service right here in Atlantis, Western Cape.',
        '26. Affordable beauty care from R10 to R200 — clear prices before you sit down.',
        '27. Self-care does not have to be complicated. Pick your treatment and WhatsApp us.',
        '28. Weekend slots fill up first — book 2 days ahead on 071 039 2095.',
        '29. Matching gel hands (' + formatPriceById('gel-hand') + ') and gel toes (' + formatPriceById('gel-toes') + ') for a tidy finish.',
        '30. House-call pamper day with family in Atlantis (' + atlantisFee + ') or Mamre (' + mamreFee + ').',
        '31. Clean station, tidy work, friendly conversation — that is Willows Beauty Salon.',
        '32. Looking for Lashes or Brows? Message 071 039 2095 to check availability and rates.',
        '33. One message on WhatsApp is all it takes to request your appointment.',
        '34. Keep your nails dry right after prep for better gel wear.',
        '35. Book your hair and nails together and save a trip across town.',
        '36. New month, fresh set — which colour are you choosing?',
        '37. Local beauty care built for Atlantis and Mamre neighbours.',
        '38. No guesswork on pricing: check our full menu before you message.',
        '39. Thank you to every client who books ahead and spreads the word.',
        '40. Ready to book? WhatsApp or call 071 039 2095 at least 2 days in advance.'
      ]
    }
  };

  const CANVA_HANDOFF = {
    palette: [
      { name: 'Blush White (Primary Ground)', hex: '#FBF5F2', usage: 'Main page & light social template background' },
      { name: 'Soft Blush', hex: '#F4E4DF', usage: 'Arched cards, secondary panels, gentle tint' },
      { name: 'Deep Plum (Wordmark & Ink)', hex: '#4A1838', usage: 'Brand name, primary headings, high-contrast buttons' },
      { name: 'Eyeliner Pink', hex: '#C73E6B', usage: 'Primary buttons, active accents, heart flourishes' },
      { name: 'Swoosh Rose', hex: '#E46B92', usage: 'Decorative eyelash/eyeliner curves only' },
      { name: 'Deep Emerald', hex: '#143C33', usage: 'Dark feature cards, footer, house-call templates' },
      { name: 'Warm Sand', hex: '#DEC7A8', usage: 'Subtle accents & highlights on dark emerald' },
      { name: 'Polish Red', hex: '#BA2D36', usage: 'Sparingly on nail-polish drops & accent marks' },
      { name: 'Leaf Green', hex: '#3F684C', usage: 'Willow-leaf botanical line art' },
      { name: 'Amber Gold', hex: '#C88A36', usage: 'Hair price-list card warmth' }
    ],
    fonts: [
      { role: 'Wordmark (Calligraphic)', webFont: 'Alex Brush', canvaEquivalent: 'Alex Brush (built into Canva)', weight: '400' },
      { role: 'Display & Prices (Editorial Serif)', webFont: 'Cormorant Garamond', canvaEquivalent: 'Cormorant Garamond (built into Canva)', weight: '600 / 400 Italic' },
      { role: 'Body & Labels (Humanist Sans)', webFont: 'Plus Jakarta Sans', canvaEquivalent: 'Plus Jakarta Sans (built into Canva)', weight: '400 / 500 / 600' }
    ]
  };

  const CONTENT = {
    brand: BRAND,
    contact: CONTACT,
    builderCredit: BUILDER_CREDIT,
    serviceCategories: SERVICE_CATEGORIES,
    houseCalls: HOUSE_CALLS,
    copyDeck: COPY_DECK,
    demoData: DEMO_DATA,
    socialPack: SOCIAL_PACK,
    canvaHandoff: CANVA_HANDOFF,
    findServiceById: findServiceById,
    formatPriceById: formatPriceById
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONTENT;
  }
  if (root) {
    root.WILLOWS_CONTENT = CONTENT;
  }
})(typeof window !== 'undefined' ? window : null);
