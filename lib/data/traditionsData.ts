import { Tradition } from '@/types';

export const fallbackTraditions: Tradition[] = [
  {
    id: 'd1000000-0000-0000-0000-000000000001',
    title: 'Navjote Ceremony',
    slug: 'navjote',
    subtitle: 'Sacred Initiation into the Zoroastrian Fold',
    description:
      'The formal initiation of a Zoroastrian child, commonly between the ages of seven and twelve, marking personal moral responsibility.',
    content: `The Navjote (from "nav" meaning new and "zote" meaning one who offers prayers) is the formal spiritual initiation of a Zoroastrian child into the community of faith.

Following a ritual purification bath (Nahan), the officiating priest (Mobed) guides the child through prayers before investing them with two sacred garments: the Sudreh, a fine white cotton undershirt featuring a small chest pocket (gireban) symbolising a repository for good deeds, and the Kusti, a sacred cord woven from seventy-two strands of lamb's wool representing the seventy-two chapters of the Yasna.

Tied three times around the waist with four knots while reciting the Kusti prayers, the ceremony affirms the young person's conscious commitment to Good Thoughts, Good Words, and Good Deeds.`,
    historical_significance:
      'Preserved continuously across centuries of migration from Persia to Gujarat, the Navjote serves as a shared spiritual milestone across Parsi and Iranian Zoroastrian families worldwide.',
    key_elements: [
      'Sudreh (white cotton undershirt with gireban)',
      'Kusti (72-strand lamb wool cord)',
      'Nahan (ritual purification bath)',
      'Din no Kalmo confession of faith',
      'Sagan blessings and rose petals',
    ],
    related_traditions: ['sacred-fire', 'lagan'],
    image_url: null,
    category: 'ceremonies',
    display_order: 1,
    published: true,
  },
  {
    id: 'd1000000-0000-0000-0000-000000000002',
    title: 'Jamshedi Navroz and Pateti',
    slug: 'navroz',
    subtitle: 'Vernal Equinox New Year and Spiritual Renewal',
    description:
      'Celebrated on the spring equinox, Navroz honours cosmic renewal, family reconciliation, and gratitude for creation.',
    content: `Navroz ("New Day") falls on the vernal equinox around 21 March, marking the astronomical balance of day and night and the arrival of spring. In Parsi tradition, Jamshedi Navroz recalls the legendary Persian ruler Jamshed.

Preceded by Pateti, a day set aside for introspection and repentance, Navroz morning begins by cleaning doorways, drawing auspicious chalk patterns (rangoli), hanging fragrant floral torans, and preparing a ceremonial silver tray (Ses) with rosewater, raw rice, sweets, and fresh greenery.

Families visit the Agiary to offer dry sandalwood to the sacred fire before gathering for festive meals and greeting neighbours with "Navroz Mubarak."`,
    historical_significance:
      'Inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity, Navroz connects the Parsi diaspora with ancient Iranian and Central Asian spring traditions.',
    key_elements: [
      'Silver Ses ceremonial tray',
      'Gulabdani (rosewater sprinkler)',
      'Threshold chalk patterns and flower torans',
      'Agiary visit with sandalwood',
      'Ravo and Falooda festive dishes',
    ],
    related_traditions: ['gahambars', 'culinary-heritage'],
    image_url: null,
    category: 'festivals',
    display_order: 2,
    published: true,
  },
  {
    id: 'd1000000-0000-0000-0000-000000000003',
    title: 'Lagan: Parsi Wedding Traditions',
    slug: 'lagan',
    subtitle: 'Sacred Vows, Cultural Synthesis and Blessings',
    description:
      'A Parsi wedding blends ancient Avestan and Pazand benedictions with joyous customs shaped over centuries in Gujarat.',
    content: `Traditional Parsi weddings (Lagan) are customarily held at dusk in open community courtyards (Baugs), reflecting long-standing customs established after settlement in Gujarat.

Preparations begin with welcoming rituals such as Achhu Michhu, in which elder family members circle the bride and groom with symbolic items to ward off ill fortune. During the central ceremony, the couple initially sit facing one another with a white cloth curtain (Parda) held between them while priests chant blessings and encircle them seven times with white cotton thread.

When the curtain drops, the couple shower one another with rice grains in good-humoured celebration, followed by the solemn Ashirwad benedictions in Pazand and Sanskrit and a communal feast often served on banana leaves.`,
    historical_significance:
      'Parsi wedding ceremonies illustrate peaceful cultural synthesis, combining ancient Iranian liturgical prayers with regional Gujarati hospitality and symbolism.',
    key_elements: [
      'Achhu Michhu blessing ritual',
      'Parda (white divider curtain)',
      'Sevenfold white thread circling',
      'Ashirwad benedictions',
      'Traditional community feast',
    ],
    related_traditions: ['navjote', 'culinary-heritage'],
    image_url: null,
    category: 'ceremonies',
    display_order: 3,
    published: true,
  },
  {
    id: 'd1000000-0000-0000-0000-000000000004',
    title: 'Atash: The Eternal Sacred Fire',
    slug: 'sacred-fire',
    subtitle: 'Consecrated Light in Zoroastrian Worship',
    description:
      'Inside Agiaries and Atash Behrams, consecrated fire is tended continuously by ordained priests as the living emblem of divine truth.',
    content: `Fire temples are classified into three consecrated grades: Atash Dadgah, Atash Adaran, and Atash Behram ("Fire of Victory"). Consecrating an Atash Behram requires gathering and purifying fires from sixteen distinct sources through prolonged liturgical prayers.

Inside the inner sanctum (Keblah), the fire rests in a large silver or bronze urn (Afarghan) tended by white-robed Mobeds wearing a cloth veil (Padan) over the mouth and nose so breath does not diminish ritual purity. Five times daily, at the change of each Gah (watch of the day), the priest performs the Boe ceremony, tolling the sanctuary bell and offering dry sandalwood (sukhad) and frankincense (loban).`,
    historical_significance:
      'The Iranshah Atash Behram in Udvada, Gujarat, remains one of the most revered pilgrimage centres for Parsis worldwide, symbolising continuity since the early settlement in Sanjan.',
    key_elements: [
      'Afarghan (consecrated fire urn)',
      'Sukhad and Loban offerings',
      'Padan (priestly mouth veil)',
      'Boe ceremony across the five Gahs',
      'Kusti prayers before entering',
    ],
    related_traditions: ['navjote'],
    image_url: null,
    category: 'prayers',
    display_order: 4,
    published: true,
  },
  {
    id: 'd1000000-0000-0000-0000-000000000005',
    title: 'Gahambars: Seasonal Feasts of Unity',
    slug: 'gahambars',
    subtitle: 'Six Primordial Creations and Communal Equality',
    description:
      'Six seasonal festivals commemorating Ahura Mazda\'s creations, centred on egalitarian shared meals and collective prayers.',
    content: `Gahambars are six five-day seasonal festivals spaced across the Zoroastrian calendar, honouring the creation of the heavens, waters, earth, plants, animals, and humanity.

A defining feature of the Gahambar is its spirit of social equality: community members regardless of wealth sit side by side to recite Afrinagan prayers of gratitude and share a communal meal prepared together.`,
    historical_significance:
      'Historically, Gahambars functioned as an important communal anchor in Gujarat and Bombay, strengthening mutual support and generosity across Parsi settlements.',
    key_elements: [
      'Six seasonal creation observances',
      'Egalitarian communal seating',
      'Afrinagan prayers of thanksgiving',
      'Shared community food preparation',
    ],
    related_traditions: ['navroz', 'culinary-heritage'],
    image_url: null,
    category: 'festivals',
    display_order: 5,
    published: true,
  },
  {
    id: 'd1000000-0000-0000-0000-000000000006',
    title: 'Parsi Culinary Heritage',
    slug: 'culinary-heritage',
    subtitle: 'Sweet, Sour and Spicy Harmony',
    description:
      'A distinctive culinary tradition uniting Persian ingredients such as dried fruits, nuts and vinegars with Gujarati spices and coastal seafood.',
    content: `Parsi cuisine reflects centuries of cultural exchange between Iran and western India, celebrated for its balance of khatu-meethu-teekhu (sour, sweet, and spicy notes).

Signature dishes include Dhansak, a slow-cooked lentil and vegetable stew traditionally served with caramelised brown rice and spiced cutlets; Patra ni Machhi, pomfret fillets coated in fresh green coconut and herb chutney and steamed in banana leaves; Sali Boti, rich stew garnished with crisp straw potatoes; and Lagan nu Custard, baked milk pudding scented with nutmeg and cardamom.`,
    historical_significance:
      'Culinary traditions serve as a living archive of migration and adaptation, passed down in family kitchens across Gujarat, Mumbai, and the worldwide diaspora.',
    key_elements: [
      'Dhansak with caramelised brown rice',
      'Patra ni Machhi steamed in banana leaves',
      'Sali Boti with crisp potato straws',
      'Lagan nu Custard',
      'Brewed sugarcane vinegar',
    ],
    related_traditions: ['navroz', 'lagan'],
    image_url: null,
    category: 'food',
    display_order: 6,
    published: true,
  },
];
