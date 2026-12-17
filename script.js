// --- DATABASE DEFINITIONS ---

const RASHIS_DATA = [
  { id: 1, sanskrit: "मेष", english: "Aries", symbol: "♈", rulingPlanet: "Mars (Mangal)", element: "Fire", quality: "Cardinal", traits: "Initiative, courage, independence, impatience, passion", dates: "March 21 – April 19", description: "The pioneer and initiator of the zodiac. Mesha represents raw energy and the flame of new beginnings. It is direct, action-oriented, and lives with a deep sense of drive." },
  { id: 2, sanskrit: "वृषभ", english: "Taurus", symbol: "♉", rulingPlanet: "Venus (Shukra)", element: "Earth", quality: "Fixed", traits: "Patience, reliability, sensuality, stubborness, loyalty", dates: "April 20 – May 20", description: "Steadfast and grounded. Vrishabha seeks comfort, stability, and aesthetic beauty. Deeply connected to the senses, it moves slowly but builds things of lasting material value." },
  { id: 3, sanskrit: "मिथुन", english: "Gemini", symbol: "♊", rulingPlanet: "Mercury (Budha)", element: "Air", quality: "Mutable", traits: "Curiosity, adaptability, eloquence, restlessness, intelligence", dates: "May 21 – June 20", description: "The intellectual explorer and communicator. Mithuna thrives in the spaces of idea exchange, networking, and learning. It is versatile, adaptable, and possesses a youthful, dual nature." },
  { id: 4, sanskrit: "कर्क", english: "Cancer", symbol: "♋", rulingPlanet: "Moon (Chandra)", element: "Water", quality: "Cardinal", traits: "Nurturing, intuition, emotional depth, defensiveness, empathy", dates: "June 21 – July 22", description: "The maternal guardian of home and heart. Karka feels life with intense emotional depth. It is highly protective of its inner circle and possesses immense intuitive power." },
  { id: 5, sanskrit: "सिंह", english: "Leo", symbol: "♌", rulingPlanet: "Sun (Surya)", element: "Fire", quality: "Fixed", traits: "Generosity, leadership, pride, creativity, warmth", dates: "July 23 – August 22", description: "The sovereign of the zodiac. Simha radiates creative vitality, warmth, and command. It acts from the heart, seeking to illuminate others while expressing its unique, authentic self." },
  { id: 6, sanskrit: "कन्या", english: "Virgo", symbol: "♍", rulingPlanet: "Mercury (Budha)", element: "Earth", quality: "Mutable", traits: "Discernment, service, meticulousness, perfectionism, analytical mind", dates: "August 23 – September 22", description: "The dedicated craftsperson and healer. Kanya analyzes the details of the world to organize and heal. It is driven by service, purification, and the pursuit of practical excellence." },
  { id: 7, sanskrit: "तुला", english: "Libra", symbol: "♎", rulingPlanet: "Venus (Shukra)", element: "Air", quality: "Cardinal", traits: "Harmony, diplomacy, aesthetic sense, indecisiveness, cooperation", dates: "September 23 – October 22", description: "The seeker of balance and connection. Tula moves through life with an eye for harmony in relationships, art, and justice. It thrives in partnership and balances opposing forces." },
  { id: 8, sanskrit: "वृश्चिक", english: "Scorpio", symbol: "♏", rulingPlanet: "Mars (Mangal)", element: "Water", quality: "Fixed", traits: "Intensity, passion, secrets, regeneration, loyalty, willpower", dates: "October 23 – November 21", description: "The sign of deep transformation and rebirth. Vrishchika plunges into the psychological depths. It possesses intense focus, strategic capacity, and the power to rise from the ashes." },
  { id: 9, sanskrit: "धनु", english: "Sagittarius", symbol: "♐", rulingPlanet: "Jupiter (Guru)", element: "Fire", quality: "Mutable", traits: "Optimism, truth-seeking, generosity, directness, freedom-loving", dates: "November 22 – December 21", description: "The eternal pilgrim and scholar. Dhanu aims its vision at the distant horizon, seeking higher philosophy, truth, and moral laws. It cannot be bound by small or narrow spaces." },
  { id: 10, sanskrit: "मकर", english: "Capricorn", symbol: "♑", rulingPlanet: "Saturn (Shani)", element: "Earth", quality: "Cardinal", traits: "Discipline, ambition, structure, patience, realism", dates: "December 22 – January 19", description: "The climbing mountain goat of the chart. Makara builds with order, rules, and elegance. It respects time and authority, ascending steadily toward material and societal summits." },
  { id: 11, sanskrit: "कुम्भ", english: "Aquarius", symbol: "♒", rulingPlanet: "Saturn (Shani)", element: "Air", quality: "Fixed", traits: "Originality, humanitarianism, detachment, intellect, collectivism", dates: "January 20 – February 18", description: "The visionary reformer pouring wisdom for all. Kumbha looks at life from an intellectual distance to serve humanity. It represents group structures, innovation, and futuristic ideas." },
  { id: 12, sanskrit: "मीन", english: "Pisces", symbol: "♓", rulingPlanet: "Jupiter (Guru)", element: "Water", quality: "Mutable", traits: "Compassion, imagination, spirituality, escapism, formlessness", dates: "February 19 – March 20", description: "The final sign that dissolves all boundaries. Meena represents dreams, spiritual liberation (Moksha), and universal love. It flows past structure, returning all individuality back to the cosmic ocean." }
];

const GRAHAS_DATA = [
  {
    id: 1, sanskrit: "सूर्य", english: "Surya (Sun)", symbol: "☉", day: "Sunday", gemstone: "Ruby", colour: "Deep Red / Gold", metal: "Copper / Gold", root: "Bel Root (Jadi)",
    domain: "Soul (Atman), Ego, Vitality, Father, Authority, Government, Leadership",
    about: "The king of the planetary council. Surya represents our soul, our core identity, and our life-giving energy. It dictates our self-confidence, relationship with our father, and public status.",
    remedies: [
      "Wake up before sunrise and offer water (Arghya) to the Sun while chanting the Gayatri Mantra.",
      "Donate copper vessels, red flowers, or wheat on Sundays to the needy.",
      "Recite Aditya Hridaya Stotra daily to boost energy and clear obstacles."
    ]
  },
  {
    id: 2, sanskrit: "चन्द्र", english: "Chandra (Moon)", symbol: "☽", day: "Monday", gemstone: "Pearl", colour: "White / Silver", metal: "Silver", root: "Khirni Root",
    domain: "Mind (Manas), Emotions, Mother, Mental peace, Nourishment, Water element",
    about: "The queen of the heavens. Chandra governs the mind, feelings, instincts, and our capacity to receive and give nourishment. It represents the mother, memory, and emotional security.",
    remedies: [
      "Practice meditation daily and drink water from a silver cup to calm the mind.",
      "Respect and serve your mother, and seek her blessings regularly.",
      "Donate milk, rice, or silver ornaments on Mondays, or keep a fast on Mondays."
    ]
  },
  {
    id: 3, sanskrit: "मंगल", english: "Mangal (Mars)", symbol: "♂", day: "Tuesday", gemstone: "Red Coral", colour: "Bright Red", metal: "Copper / Brass", root: "Anantmool Root",
    domain: "Energy, Courage, Strength, Siblings, Land, Action, Logic, Wars",
    about: "The commander-in-chief. Mangal represents physical energy, willpower, courage, and action. It rules our muscles, blood, and siblings. A strong Mars grants protective drive, while an afflicted Mars causes anger and accidents.",
    remedies: [
      "Chant the Hanuman Chalisa every Tuesday to channel Martian energy constructively.",
      "Donate red lentils (Masoor Dal), copper, or sweet foods on Tuesdays.",
      "Maintain a good relationship with siblings and avoid impulsive verbal disputes."
    ]
  },
  {
    id: 4, sanskrit: "बुध", english: "Budha (Mercury)", symbol: "☿", day: "Wednesday", gemstone: "Emerald", colour: "Green", metal: "Bronze", root: "Vidhara Root",
    domain: "Intellect, Communication, Speech, Trade, Analysis, Writing, Mathematics",
    about: "The messenger and the merchant. Budha rules communication, transaction, analytical writing, humor, and speech. It is highly adaptable, adopting the nature of planets it resides with.",
    remedies: [
      "Feed green grass or spinach to cows on Wednesday mornings.",
      "Keep green plants in your living area and support children's education.",
      "Recite Vishnu Sahasranama to clear communication blocks and improve intelligence."
    ]
  },
  {
    id: 5, sanskrit: "गुरु", english: "Guru (Jupiter)", symbol: "♃", day: "Thursday", gemstone: "Yellow Sapphire", colour: "Yellow / Gold", metal: "Gold", root: "Banana / Turmeric Root",
    domain: "Wisdom, Dharma, Luck, Wealth, Guru, Children, Expansion, Philosophy",
    about: "The divine teacher of the gods (Brihaspati). Guru expands whichever house it occupies or aspects. It represents wisdom, wealth, spiritual path, children, and our moral principles.",
    remedies: [
      "Offer yellow flowers, chana dal, or turmeric to a banana tree on Thursdays.",
      "Donate books, yellow clothes, or sweets to priests, teachers, or elders.",
      "Fast on Thursdays and read scriptures or listen to guru talks."
    ]
  },
  {
    id: 6, sanskrit: "शुक्र", english: "Shukra (Venus)", symbol: "♀", day: "Friday", gemstone: "Diamond", colour: "Translucent White / Pastel", metal: "Silver / Platinum", root: "Arand Root",
    domain: "Love, Marriage, Creative Art, Luxury, Desires, Vehicles, Harmony, Healing",
    about: "The teacher of the Daityas (Asuras). Shukra rules aesthetics, romance, spouse, refinement, transport, and artistic skills. It represents our capacity to experience joy, harmony, and luxury.",
    remedies: [
      "Respect your spouse or partner and treat women with utmost honor.",
      "Donate white food products like sugar, curd, or white clothes on Fridays.",
      "Keep your living spaces fragrant, clean, and decorated with fresh flowers."
    ]
  },
  {
    id: 7, sanskrit: "शनि", english: "Shani (Saturn)", symbol: "♄", day: "Saturday", gemstone: "Blue Sapphire", colour: "Black / Dark Blue", metal: "Iron", root: "Shami Root",
    domain: "Karma, Time, Discipline, Delays, Obstacles, Renunciation, Longevity, Service",
    about: "The strict judge of karma. Shani moves slowly, requiring discipline, patience, and humility. It forces us to work through debt and limitation, teaching through renunciation.",
    remedies: [
      "Light a mustard oil lamp under a Peepal tree on Saturday evenings.",
      "Help, serve, and donate footwear, iron goods, or black sesame seeds to laborers or the disabled.",
      "Chant Shani Mantra ('Om Sham Shanaishcharaya Namah') 108 times on Saturday mornings."
    ]
  },
  {
    id: 8, sanskrit: "राहु", english: "Rahu (North Node)", symbol: "☊", day: "Saturday (Associated)", gemstone: "Hessonite Gomed", colour: "Smoky Gray", metal: "Lead", root: "Chandan Root",
    domain: "Obsession, Ambition, Technology, Illusions, Foreigners, Outcasts, Unorthodox ways",
    about: "The head of the dragon. Rahu represents shadow cravings, obsessions, sudden developments, and modern technology. It pushes us beyond our traditional comfort zone.",
    remedies: [
      "Donate items of smoky gray color, blankets, or coconuts to homeless shelters.",
      "Feed stray dogs, especially black dogs, on Saturdays.",
      "Chant the Rahu Beej Mantra ('Om Raam Rahave Namah') at dusk."
    ]
  },
  {
    id: 9, sanskrit: "केतु", english: "Ketu (South Node)", symbol: "☋", day: "Tuesday (Associated)", gemstone: "Cat's Eye Lehsuniya", colour: "Spotted / Multi-color", metal: "Lead / Mixed", root: "Asvagandha Root",
    domain: "Moksha (Liberation), Detachment, Occult, Spirituality, Past karma, Loss, Surgery",
    about: "The tail of the dragon. Ketu represents spiritual liberation, renunciation, psychic intuition, and computational coding. It dissolves physical attachments to make way for soul release.",
    remedies: [
      "Feed multi-colored birds or street cats daily.",
      "Donate warm blankets, gray cloth, or metal cutlery to monks or shelters.",
      "Chant the Ketu Beej Mantra ('Om Kem Ketave Namah') to enhance spiritual intuition."
    ]
  }
];

// --- UPGRAH DATA (11 Upagrahas according to BPHS) ---
const UPGRAH_DATA = [
  {
    imageKey: "a1",
    sanskrit: "धूम",
    english: "Dhuma (The Celestial Smoke)",
    symbol: "♨",
    category: "Aprakasha Graha",
    ruler: "Shadow of Sun (Surya)",
    calculation: "Sun's Longitude + 133°20' (4 Signs, 13°20')",
    domain: "Heat, fevers, burning ambition, internal restlessness, vision obstruction",
    about: "Dhuma represents the blinding smoke and heat that precedes sacred fire. It manifests as a veil of agitation, fierce desire, and friction in endeavors that eventually forge spiritual clarity.",
    remedies: [
      "Offer red flowers and clean water (Arghya) to Surya at dawn.",
      "Chant the Gayatri Mantra 108 times daily to dissipate confusion.",
      "Perform cooling Pranayama (Sheetali / Sheetkari) and donate copper on Sundays."
    ]
  },
  {
    imageKey: "a2",
    sanskrit: "व्यतीपात",
    english: "Vyatipata (The Cosmic Calamity)",
    symbol: "⚡",
    category: "Aprakasha Graha",
    ruler: "Rahu / Inversion Point",
    calculation: "360° - Dhuma (12 Signs minus Dhuma)",
    domain: "Sudden reversals, karmic shocks, instability, volatile career shifts",
    about: "Vyatipata indicates sudden downward turns and karmic upheavals designed to shatter false security. It tests our moral foundation and induces humility through unexpected events.",
    remedies: [
      "Recite the Mahamrityunjaya Mantra to safeguard against sudden perils.",
      "Offer raw milk and water to a Shiva Lingam on Mondays.",
      "Water a sacred Peepal tree and maintain ethical transparency in finances."
    ]
  },
  {
    imageKey: "a3",
    sanskrit: "परिवेष",
    english: "Parivesha (The Optical Halo)",
    symbol: "⭕",
    category: "Aprakasha Graha",
    ruler: "Lunar Shadow / Enclosure",
    calculation: "Vyatipata + 180° (6 Signs added to Vyatipata)",
    domain: "Siege mentality, emotional isolation, phobias, defensive containment",
    about: "Parivesha is the luminous ring or optical halo surrounding a celestial body. Astrologically, it signifies imprisonment of thoughts, claustrophobia, and feeling surrounded by obstacles.",
    remedies: [
      "Drink water from a silver cup to balance the emotional mind.",
      "Practice grounding meditation in open green nature.",
      "Chant 'Om Som Somaya Namah' and donate white rice or milk to the needy."
    ]
  },
  {
    imageKey: "a4",
    sanskrit: "इन्द्रचाप",
    english: "Indrachapa (The Cosmic Rainbow)",
    symbol: "🏹",
    category: "Aprakasha Graha",
    ruler: "Venusian Illusion (Kodanda)",
    calculation: "360° - Parivesha (12 Signs minus Parivesha)",
    domain: "Mirages, deceptive allure, speculative temptations, decorative vanity",
    about: "Indrachapa represents the colorful illusion of a rainbow—alluring yet impossible to grasp. It reflects misleading promises, speculative financial hazards, and infatuations.",
    remedies: [
      "Recite the Sri Suktam with devotion to purify financial karma.",
      "Maintain strict honesty in partnerships and avoid get-rich-quick schemes.",
      "Donate white clothing or sweets to women or shelters on Fridays."
    ]
  },
  {
    imageKey: "a5",
    sanskrit: "उपकेतु",
    english: "Upaketu (The Sub-Comet)",
    symbol: "☄",
    category: "Aprakasha Graha",
    ruler: "Ketu Harbinger",
    calculation: "Indrachapa + 16°40' (Adding 30° returns to the Sun)",
    domain: "Sudden endings, detachment, loss of egoic pride, flash enlightenment",
    about: "Upaketu is the fiery banner of dissolution. It brings abrupt endings to outdated attachments, triggering immediate spiritual wakefulness and liberation through renunciation.",
    remedies: [
      "Recite Ganesha Atharvashirsha to remove spiritual impediments.",
      "Feed multi-colored birds or stray animals without expectation.",
      "Practice daily non-attachment and selfless community service."
    ]
  },
  {
    imageKey: "a6",
    sanskrit: "काल",
    english: "Kala (The Lord of Time)",
    symbol: "⌛",
    category: "Kala-based Upagraha",
    ruler: "Surya's Diurnal Portion",
    calculation: "Day/Night 1/8th segment ruled by the Sun",
    domain: "Punctuality, bureaucratic delays, authority tests, fatherly karma",
    about: "Kala governs the stern laws of time and government authority. When prominent, it causes administrative delays that test a person's patience, perseverance, and dedication to duty.",
    remedies: [
      "Practice strict punctuality in professional commitments.",
      "Perform Surya Namaskar and touch the feet of father or elders for blessings.",
      "Donate wheat or gold-colored grains on Sunday mornings."
    ]
  },
  {
    imageKey: "a7",
    sanskrit: "मृत्यु",
    english: "Mrityu (The Force of Crisis)",
    symbol: "⚔",
    category: "Kala-based Upagraha",
    ruler: "Mangal's Diurnal Portion",
    calculation: "Day/Night 1/8th segment ruled by Mars",
    domain: "Physical vulnerability, sharp disputes, surgical crises, combativeness",
    about: "Mrityu represents the sharp, cutting nature of Mars in critical timing. It demands supreme presence of mind, courage under physical danger, and restrained anger during conflict.",
    remedies: [
      "Chant the Hanuman Chalisa on Tuesdays with earnest focus.",
      "Avoid rash, impulsive arguments and driving under emotional duress.",
      "Donate red lentils (Masoor Dal) or assist blood donation drives."
    ]
  },
  {
    imageKey: "a8",
    sanskrit: "अर्धप्रहर",
    english: "Ardhaprahara (The Quarter-Period)",
    symbol: "⚖",
    category: "Kala-based Upagraha",
    ruler: "Budha's Diurnal Portion",
    calculation: "Day/Night 1/8th segment ruled by Mercury",
    domain: "Commercial negotiations, intellectual strain, contractual scrutiny",
    about: "Ardhaprahara is the intellectual gatekeeper. It influences trade communications, legal contracts, and analytical calculations, exposing subtle loopholes and nervous fatigue.",
    remedies: [
      "Feed green fodder or spinach to cows on Wednesday mornings.",
      "Carefully review all legal agreements before signing.",
      "Chant the Budha Gayatri Mantra for mental clarity and peaceful speech."
    ]
  },
  {
    imageKey: "a9",
    sanskrit: "यमघण्टक",
    english: "Yamaghantaka (The Bell of Yama)",
    symbol: "🔔",
    category: "Kala-based Upagraha",
    ruler: "Guru's Diurnal Portion",
    calculation: "Day/Night 1/8th segment ruled by Jupiter",
    domain: "Auspicious shelter, divine protection, judicial ethics, moral rescue",
    about: "The most benevolent among Upagrahas. Yamaghantaka rings a protective bell that shields the native against untimely catastrophes and provides moral clarity in deep dilemmas.",
    remedies: [
      "Honor teachers, sages, and spiritual mentors with yellow offerings.",
      "Study philosophical texts (Bhagavad Gita or Upanishads).",
      "Apply a chandan or turmeric tilak and support student education."
    ]
  },
  {
    imageKey: "a10",
    sanskrit: "गुलिक",
    english: "Gulika (Saturn's Potent Seed)",
    symbol: "🪐",
    category: "Kala-based Upagraha",
    ruler: "Shani's Start Point",
    calculation: "Beginning of Saturn's 1/8th segment of day/night",
    domain: "Deep karmic debts, chronic trials, spiritual endurance, past-life seeds",
    about: "Gulika is universally considered the most influential Upagraha in Vedic horoscopy. It pinpoints where the soul must carry heavy karmic stones until transformed into diamond resilience.",
    remedies: [
      "Light a mustard oil lamp under a Peepal tree on Saturday evenings.",
      "Provide food, clothes, or footwear to elderly laborers.",
      "Recite 'Om Sham Shanaishcharaya Namah' 108 times on Saturdays."
    ]
  },
  {
    imageKey: "a11",
    sanskrit: "मांदि",
    english: "Mandi (The Slow Restrictor)",
    symbol: "⏳",
    category: "Kala-based Upagraha",
    ruler: "Shani's Midpoint",
    calculation: "Middle of Saturn's 1/8th segment of day/night",
    domain: "Sluggishness, weighty responsibilities, unhurried introspection, humility",
    about: "Mandi embodies Saturn's unyielding pace. It slows down external vanity, forcing the individual to look within, clean residual guilt, and embrace humble, selfless dedication.",
    remedies: [
      "Chant 'Om Namah Shivaya' with unbroken regularity.",
      "Feed stray black dogs or crows daily.",
      "Embrace quiet patience and avoid complaining during delays."
    ]
  }
];

const BHAVAS_DATA = [
  {
    number: 1, sanskrit: "लग्न / प्रथम भाव", english: "First House (Lagna)", alt: "House of Self (Tanu Bhava)", significator: "Sun (Surya)", category: "Dharma",
    keyAreas: "Physical body, head, general appearance, self-identity, health, lifespan, path in life",
    about: "The rising sign at birth. It forms the structure of the entire chart. It governs physical appearance, ego projection, self-confidence, and general constitution.",
    description: "The first house acts as the lens through which you engage the world. It sets the baseline of physical vitality, personal outlook, and your life journey. A strong first house or first lord ensures quick recovery from illnesses and helps you seize life opportunities."
  },
  {
    number: 2, sanskrit: "धन / द्वितीय भाव", english: "Second House", alt: "House of Wealth (Dhana Bhava)", significator: "Jupiter (Guru)", category: "Artha",
    keyAreas: "Accumulated wealth, speech, family, face, food habits, personal values, self-worth",
    about: "Governs personal finances, assets, speech, family background, and the food you consume.",
    description: "The second house is not just money, but everything you hold onto: values, family traditions, and your voice. It shows your early childhood environment and how you manifest assets through resource management."
  },
  {
    number: 3, sanskrit: "सहज / तृतीय भाव", english: "Third House", alt: "House of Siblings (Bhratri Bhava)", significator: "Mars (Mangal)", category: "Kama",
    keyAreas: "Younger siblings, short travels, writing, hands and shoulders, courage, willpower, communication",
    about: "Rules physical strength, initiative, hobbies, media skills, and immediate neighbors.",
    description: "Known as a house of self-effort (Upachaya). The third house details the struggles and courage you exert to shape your destiny. It governs local transport, short journeys, and analytical skills using the hands."
  },
  {
    number: 4, sanskrit: "सुख / चतुर्थ भाव", english: "Fourth House", alt: "House of Happiness (Matri Bhava)", significator: "Moon (Chandra)", category: "Moksha",
    keyAreas: "Mother, home, land, vehicles, inner happiness, emotional foundations, chest",
    about: "Rules our private life, properties, vehicular comforts, and connection to our homeland.",
    description: "The fourth house forms the emotional base of the chart. It indicates your relationship with your mother, the atmosphere of your household, and whether you feel content within yourself."
  },
  {
    number: 5, sanskrit: "पुत्र / पञ्चम भाव", english: "Fifth House", alt: "House of Intellect (Putra Bhava)", significator: "Jupiter (Guru)", category: "Dharma",
    keyAreas: "Children, creativity, romance, high intellect, past life merit (Poorva Punya), speculation",
    about: "Governs intelligence, education, speculative investments, mantra recitation, and fun.",
    description: "A highly auspicious trine house. The fifth house holds the rewards of past life actions. It showcases your capability to create—be it children, art, ideas, or romantic bonds."
  },
  {
    number: 6, sanskrit: "रिपु / षष्ठ भाव", english: "Sixth House", alt: "House of Service (Ari Bhava)", significator: "Mars (Mangal) & Saturn (Shani)", category: "Artha",
    keyAreas: "Diseases, debts, daily service, pets, enemies, lawsuits, obstacle management, lower abdomen",
    about: "Rules conflict resolution, clinical service, everyday duties, and physical debts.",
    description: "An Upachaya house representing life challenges. It shows your capacity to fight back against diseases and enemies, handle debt, and perform meticulous routine service."
  },
  {
    number: 7, sanskrit: "जाया / सप्तम भाव", english: "Seventh House", alt: "House of Partnerships (Yuvati Bhava)", significator: "Venus (Shukra)", category: "Kama",
    keyAreas: "Marriage, business partners, public interactions, spouse qualities, kidney, foreign travels",
    about: "Governs spouse, marriage contract, close friendships, business relations, and legal negotiations.",
    description: "The mirror opposite of the first house. The seventh house governs the 'Other' — how you build legal contracts, balance marriage, interact with the masses, and relate to open competitors."
  },
  {
    number: 8, sanskrit: "मृत्यु / अष्टम भाव", english: "Eighth House", alt: "House of Transformation (Randhra Bhava)", significator: "Saturn (Shani)", category: "Moksha",
    keyAreas: "Longevity, secrets, unearned wealth, occult science, inheritance, sudden disasters, genitals",
    about: "Rules long life, mystical exploration, joint finances, taxes, and psychological death-rebirth cycles.",
    description: "The most mystical house in Jyotish. It governs sudden changes, secrets, and research. Planets placed here are hidden from view, forcing you to undergo major life transformations to unlock their power."
  },
  {
    number: 9, sanskrit: "धर्म / नवम भाव", english: "Ninth House", alt: "House of Fate (Bhagya Bhava)", significator: "Jupiter (Guru)", category: "Dharma",
    keyAreas: "Father, Guru, higher studies, long-distance journeys, religious philosophy, luck, thighs",
    about: "Governs spiritual path, pilgrimage, teachers, principles, and systemic fortune.",
    description: "The house of ultimate fortune (Bhagya). The ninth house indicates your spiritual alignment, relationship with your father as your first teacher, and the luck that cushions you through life's falls."
  },
  {
    number: 10, sanskrit: "कर्म / दशम भाव", english: "Tenth House", alt: "House of Career (Karma Bhava)", significator: "Sun (Surya), Mercury, Jupiter", category: "Artha",
    keyAreas: "Profession, public reputation, career rank, social status, knees, authority figures",
    about: "Rules actions in the outside world, profession, leadership position, and career success.",
    description: "The highest point of the chart. The tenth house represents public service and what you are known for in society. It shows your leadership capabilities, authority, and professional achievements."
  },
  {
    number: 11, sanskrit: "लाभ / एकादश भाव", english: "Eleventh House", alt: "House of Gains (Labha Bhava)", significator: "Jupiter (Guru)", category: "Kama",
    keyAreas: "Income, fulfillment of desires, elder siblings, network circles, awards, social status, ankles",
    about: "Rules cash inflow, profit, large organizations, peer networks, and ambitions.",
    description: "A highly beneficial Upachaya house where planets grow to deliver profits. It represents your dreams coming to fruition, money earned from your profession, and the networks that support you."
  },
  {
    number: 12, sanskrit: "व्यय / द्वादश भाव", english: "Twelfth House", alt: "House of Liberation (Vyaya Bhava)", significator: "Saturn (Shani)", category: "Moksha",
    keyAreas: "Spiritual liberation, expenditures, foreign lands, isolation, sleep, dreams, hospitals, feet",
    about: "Rules charity, letting go, spiritual retreats, bedroom comfort, travel to far countries.",
    description: "The final step of the zodiac cycle. The twelfth house is the house of loss (Vyaya), which represents both spending currency and letting go of the ego. It is the gate to subconscious dreams and Moksha."
  }
];

const NAKSHATRAS_DATA = [
  { number: 1, sanskrit: "अश्विनी", transliteration: "Ashwini", meaning: "Born of the horse woman", deity: "Ashwin Kumaras (Golden Twins of Healing)", planet: "Ketu", rashi: "Aries", symbol: "Horse's head", about: "A constellation of speed, healing, and direct action. Ashwini is youthful and swift, ruling physician crafts, physical medicine, and pioneering activities." },
  { number: 2, sanskrit: "भरणी", transliteration: "Bharani", meaning: "The bearer", deity: "Yama (God of Death and Justice)", planet: "Venus", rashi: "Aries", symbol: "Yoni (womb)", about: "Rules creation and destruction. Bharani represents struggle, patience, and processing karmic blockages. It displays high creative fertility under intense compression." },
  { number: 3, sanskrit: "कृत्तिका", transliteration: "Krittika", meaning: "The cutter / Pleiades", deity: "Agni (God of Sacred Fire)", planet: "Sun", rashi: "Aries / Taurus", symbol: "A knife or flame", about: "Represents purification, critical analysis, and nurturing. Krittika cuts away imperfections and errors to nourish what is pure." },
  { number: 4, sanskrit: "रोहिणी", transliteration: "Rohini", meaning: "The red one", deity: "Brahma (The Creator)", planet: "Moon", rashi: "Taurus", symbol: "Chariot / Cart", about: "Governs agricultural growth, beauty, fashion, and sensuality. Rohini is highly charming, magnetic, and rules over the manifestation of material luxuries." },
  { number: 5, sanskrit: "मृगशिरा", transliteration: "Mrigashira", meaning: "The deer's head", deity: "Soma (God of nectar, Moon)", planet: "Mars", rashi: "Taurus / Gemini", symbol: "Deer's head", about: "Governs intellectual search, travel, curiosity, and gentleness. Like a deer wandering the forest, Mrigashira searches for truth." },
  { number: 6, sanskrit: "आर्द्रा", transliteration: "Ardra", meaning: "The moist one", deity: "Rudra (The Storm Lord)", planet: "Rahu", rashi: "Gemini", symbol: "Teardrop / Diamond", about: "Represents storms, emotional releases, and clearing out old foundations. Ardra brings chaos and tears that eventually wash away illusions, leaving clarity." },
  { number: 7, sanskrit: "पुनर्वसु", transliteration: "Punarvasu", meaning: "Return of the light", deity: "Aditi (Cosmic Mother of Gods)", planet: "Jupiter", rashi: "Gemini / Cancer", symbol: "Quiver of arrows", about: "Represents renewal, returning to home, security, and restoration. It is highly protective and philosophical." },
  { number: 8, sanskrit: "पुष्य", transliteration: "Pushya", meaning: "Nourisher", deity: "Brihaspati (Teacher of Gods)", planet: "Saturn", rashi: "Cancer", symbol: "Flower / Circle", about: "Considered the most auspicious Nakshatra for spiritual activities. Pushya provides nourishment, protection, spiritual wisdom, and guidance." },
  { number: 9, sanskrit: "आश्लेषा", transliteration: "Ashlesha", meaning: "The clinging star", deity: "Nagas (Divine Serpents)", planet: "Mercury", rashi: "Cancer", symbol: "Coiled serpent", about: "Rules intuition, hypnotic magnetism, defense mechanisms, and occult knowledge. It carries strong energy of Kundalini." },
  { number: 10, sanskrit: "मघा", transliteration: "Magha", meaning: "The great one", deity: "Pitrs (Ancestral Spirits)", planet: "Ketu", rashi: "Leo", symbol: "Royal throne", about: "Governs lineage, inheritance, royalty, and historical memory. Magha respects traditions and uses ancestral power to rule." },
  { number: 11, sanskrit: "पूर्व फाल्गुनी", transliteration: "Purva Phalguni", meaning: "The former reddish one", deity: "Bhaga (God of marital bliss)", planet: "Venus", rashi: "Leo", symbol: "Hammock / Front legs of bed", about: "Rules leisure, creativity, theatrical arts, romance, and sensory satisfaction." },
  { number: 12, sanskrit: "उत्तर फाल्गुनी", transliteration: "Uttara Phalguni", meaning: "The latter reddish one", deity: "Aryaman (God of patronage)", planet: "Sun", rashi: "Leo / Virgo", symbol: "Back legs of bed", about: "Rules societal contracts, long marriages, philanthropy, and reliability. It builds communities through loyal friendship." },
  { number: 13, sanskrit: "हस्त", transliteration: "Hasta", meaning: "The hand", deity: "Savitar (The Sun God)", planet: "Moon", rashi: "Virgo", symbol: "Open hand", about: "Rules handicraft, clinical therapy, healing touch, comedy, and magic tricks. It signifies dexterity and physical skill." },
  { number: 14, sanskrit: "चित्रा", transliteration: "Chitra", meaning: "The bright one", deity: "Vishwakarma (Divine Architect)", planet: "Mars", rashi: "Virgo / Libra", symbol: "Bright jewel / Pearl", about: "Rules architecture, visual design, jewelry, and artistic drafting. Chitra values external beauty and precision." },
  { number: 15, sanskrit: "स्वाती", transliteration: "Swati", meaning: "Self-going", deity: "Vayu (Wind God)", planet: "Rahu", rashi: "Libra", symbol: "Young sprout in wind", about: "Rules flexibility, business trade, communication, and music. Swati is independent and adapts quickly like a breeze." },
  { number: 16, sanskrit: "विशाखा", transliteration: "Vishakha", meaning: "The forked one", deity: "Indra & Agni (Dual deities)", planet: "Jupiter", rashi: "Libra / Scorpio", symbol: "Triumphal Archway", about: "Signifies singular goal-focus, ambition, competitive triumph, and celebration." },
  { number: 17, sanskrit: "अनुराधा", transliteration: "Anuradha", meaning: "Following Radha", deity: "Mitra (God of friendships)", planet: "Saturn", rashi: "Scorpio", symbol: "Lotus flower", about: "Governs devotion, collective organization, loyalty, and music. Anuradha blossoms in difficult conditions." },
  { number: 18, sanskrit: "ज्येष्ठा", transliteration: "Jyeshtha", meaning: "The eldest", deity: "Indra (King of Gods)", planet: "Mercury", rashi: "Scorpio", symbol: "Circular amulet", about: "Rules seniority, defensive shielding, occult research, and responsibility. It represents protection." },
  { number: 19, sanskrit: "मूल", transliteration: "Mula", meaning: "The root", deity: "Nirriti (Goddess of dissolution)", planet: "Ketu", rashi: "Sagittarius", symbol: "Bundle of roots", about: "Rules research, deep investigation, uprooting old structures, and spiritual realization." },
  { number: 20, sanskrit: "पूर्वाषाढ़ा", transliteration: "Purva Ashadha", meaning: "The former invincible one", deity: "Apas (Water Goddess)", planet: "Venus", rashi: "Sagittarius", symbol: "Fan", about: "Rules purification, self-confidence, artistic expression, and early success." },
  { number: 21, sanskrit: "उत्तराषाढ़ा", transliteration: "Uttara Ashadha", meaning: "The latter invincible one", deity: "Vishvadevas (All-Gods)", planet: "Sun", rashi: "Sagittarius / Capricorn", symbol: "Elephant's tusk", about: "Rules universal ideals, structured duty, final success, and deep sincerity." },
  { number: 22, sanskrit: "श्रवण", transliteration: "Shravana", meaning: "Hearing", deity: "Vishnu (The Preserver)", planet: "Moon", rashi: "Capricorn", symbol: "Three footprints", about: "Rules oral knowledge, learning, chanting, and auditory processing. Shravana learns by quiet listening." },
  { number: 23, sanskrit: "धनिष्ठा", transliteration: "Dhanishtha", meaning: "The wealthiest", deity: "Ashta Vasus (Elemental Gods)", planet: "Mars", rashi: "Capricorn / Aquarius", symbol: "Drum", about: "Rules musical rhythm, empty space, material wealth, fame, and organizational capacity." },
  { number: 24, sanskrit: "शतभिषा", transliteration: "Shatabhisha", meaning: "A hundred physicians", deity: "Varuna (God of cosmic waters)", planet: "Rahu", rashi: "Aquarius", symbol: "Empty circle", about: "Rules medical treatments, electronics, isolation, secrecy, and high science. It is highly analytical." },
  { number: 25, sanskrit: "पूर्व भाद्रपद", transliteration: "Purva Bhadrapada", meaning: "The former blessed feet", deity: "Aja Ekapad (One-footed fire serpent)", planet: "Jupiter", rashi: "Aquarius / Pisces", symbol: "Sword", about: "Rules intense transformation, sacrificial passion, and esoteric wisdom. It possesses radical energy." },
  { number: 26, sanskrit: "उत्तर bhadrapada", transliteration: "Uttara Bhadrapada", meaning: "The latter blessed feet", deity: "Ahir Budhnya (Dragon of the deep)", planet: "Saturn", rashi: "Pisces", symbol: "Twin faces", about: "Rules steady depth, spiritual stability, control over impulses, and charity. It represents deep wisdom." },
  { number: 27, sanskrit: "रेवती", transliteration: "Revati", meaning: "The wealthy", deity: "Pushan (Protector of paths)", planet: "Mercury", rashi: "Pisces", symbol: "Fish", about: "The final Nakshatra. Rules safe travel, transition, animal care, wealth, and liberation." }
];

const NUMEROLOGY_DATA = [
  { number: 1, planet: "Sun (Surya)", traits: "Leadership, independence, originality, ambition, pioneering spirit", colors: "Gold, Yellow, Orange", gemstones: "Ruby", metal: "Copper / Gold", day: "Sunday" },
  { number: 2, planet: "Moon (Chandra)", traits: "Cooperation, intuition, sensitivity, diplomacy, artistic mind", colors: "White, Silver, Cream", gemstones: "Pearl", metal: "Silver", day: "Monday" },
  { number: 3, planet: "Jupiter (Guru)", traits: "Wisdom, expansion, optimism, discipline, teaching, luck", colors: "Yellow, Mauve, Gold", gemstones: "Yellow Sapphire", metal: "Gold", day: "Thursday" },
  { number: 4, planet: "Rahu (North Node)", traits: "Unorthodox, rebellion, innovation, sudden shifts, technology", colors: "Smoky Gray, Electric Blue", gemstones: "Hessonite Gomed", metal: "Lead", day: "Saturday" },
  { number: 5, planet: "Mercury (Budha)", traits: "Intelligence, quick communication, trade skills, analytical mind", colors: "Light Green, Turquoise", gemstones: "Emerald", metal: "Bronze", day: "Wednesday" },
  { number: 6, planet: "Venus (Shukra)", traits: "Love, harmony, luxury, artistic refinement, magnetic attraction", colors: "Pastel Pink, White, Light Blue", gemstones: "Diamond", metal: "Silver / Platinum", day: "Friday" },
  { number: 7, planet: "Ketu (South Node)", traits: "Mysticism, detachment, intuition, research, introspection", colors: "Light Yellow, Gray", gemstones: "Cat's Eye", metal: "Lead / Bronze", day: "Tuesday" },
  { number: 8, planet: "Saturn (Shani)", traits: "Discipline, organization, hard work, delay, endurance", colors: "Dark Blue, Black, Dark Gray", gemstones: "Blue Sapphire", metal: "Iron", day: "Saturday" },
  { number: 9, planet: "Mars (Mangal)", traits: "Courage, energy, humanitarianism, combativeness, strong will", colors: "Crimson Red, Rose Pink", gemstones: "Red Coral", metal: "Copper", day: "Tuesday" }
];

// --- REVIEWS DATA (Exact 30 Reviews Provided) ---
const REVIEWS_DATA = [
  { rating: "4.9", name: "Ciel Williams", text: "I’ve been following their daily and weekly horoscopes for almost a year now and the accuracy is honestly surprising. The career guidance they gave me last month helped me make a big decision with a lot more confidence. Feels personal, not generic." },
  { rating: "5.0", name: "Siddhi Shah", text: "Absolutely love the detailed birth chart analysis. Everything was explained so clearly and the remedies suggested actually made sense. Felt like they really understood my situation. Highly recommend!" },
  { rating: "4.7", name: "Anonymous", text: "Was a bit skeptical at first but the compatibility report for me and my partner was spot on. Even predicted a few things that later came true. Will definitely come back for more." },
  { rating: "4.8", name: "Daksh Singh Rathore", text: "The monthly predictions have been consistently good. Not the usual vague stuff you see everywhere. Practical advice mixed with astrology which I really appreciate." },
  { rating: "4.6", name: "Anshika Verma", text: "Got my kundli matched and the report was thorough. They didn’t just give a yes/no — they explained the strengths and the areas to be careful about. Very balanced and professional." },
  { rating: "5.0", name: "Manish Khattar", text: "Been consulting them for career and finance related questions. The insights have been helpful more than once. Clear communication and no unnecessary fear-mongering. Great experience." },
  { rating: "4.9", name: "Shubhi Gautam", text: "I love how they explain everything in simple language. The planetary transit updates are my favourite. Feels like having a knowledgeable friend who happens to know astrology really well." },
  { rating: "4.7", name: "Avneet Bhatia", text: "Tried the yearly forecast and it was surprisingly detailed. A few predictions already matched real events in my life. Looking forward to the next consultation." },
  { rating: "4.8", name: "Harshavardhan", text: "The remedies suggested for Saturn period were practical and easy to follow. Not the usual expensive rituals. Appreciated the grounded approach." },
  { rating: "5.0", name: "Tejindar Sandhu", text: "Excellent reading. The astrologer was patient, listened carefully, and gave clear guidance. Felt respected and not rushed at all. Will recommend to family." },
  { rating: "4.6", name: "Noor Siddique", text: "Good experience overall. The relationship compatibility analysis was insightful and helped us understand each other better. Would have liked a slightly longer session, but still satisfied." },
  { rating: "4.9", name: "Reman Sayyed", text: "Their predictions about a job change came true within the given timeframe. That built a lot of trust. Now I check their weekly updates regularly." },
  { rating: "4.8", name: "Aarna Sayyed", text: "Very calming and positive experience. The way they explained my chart made me feel hopeful without giving false promises. Soft-spoken and knowledgeable." },
  { rating: "4.7", name: "Tripti Ahuja", text: "I got the detailed life path reading and it was quite accurate about my past patterns. The suggestions for the coming year feel realistic and doable." },
  { rating: "5.0", name: "Nitya Nanda", text: "One of the better astrology consultations I’ve had. No drama, just clear analysis and useful advice. The follow-up notes were a nice touch too." },
  { rating: "4.8", name: "Sharad Hinduja", text: "Been using their app/site for daily predictions and the accuracy is better than most free ones I’ve tried. The paid personalised report was worth it." },
  { rating: "4.6", name: "Piyush Vaswani", text: "Solid service. The muhurat suggestions for an important event were helpful and the timing worked out well. Straightforward and professional." },
  { rating: "4.9", name: "Robin Thomas", text: "I usually don’t believe in these things much, but the career guidance they provided aligned with real opportunities that came later. Impressed enough to write this." },
  { rating: "4.7", name: "Prince Mathew", text: "Nice experience. The birth chart explanation was detailed without being overwhelming. They answered all my follow-up questions patiently." },
  { rating: "5.0", name: "Shrestha Singhania", text: "Beautiful and insightful reading. Felt very personalised. The remedies were simple and the overall tone was encouraging. Definitely coming back." },
  { rating: "4.8", name: "Pema Sangma", text: "Accurate transit predictions and good practical advice. I especially liked that they focus on what you can actually do rather than just listing problems." },
  { rating: "4.9", name: "Arnav Bora", text: "The compatibility report was balanced and realistic. Helped us have better conversations. Will recommend to friends who are looking for serious astrology advice." },
  { rating: "4.6", name: "Kumari Adi", text: "Good overall. The yearly overview covered career, health and relationships quite well. A couple of points were very accurate. Happy with the service." },
  { rating: "4.8", name: "Ansh Maurya", text: "Clear, no-nonsense consultation. Appreciated that they didn’t push expensive remedies. Just honest analysis and practical suggestions. Would consult again." },
  { rating: "5.0", name: "Prabhakar Goel", text: "Very satisfied. The detailed analysis of my dasha periods was excellent and helped me plan better. Professional, knowledgeable and respectful of time." },
  { rating: "4.7", name: "Anonymous", text: "Tried them on a friend’s recommendation. The reading felt genuine and the predictions about a family matter turned out correct. Good experience." },
  { rating: "4.9", name: "Anonymous", text: "I’ve taken two consultations so far and both were helpful. The second one especially felt more personalised. Reliable and consistent service." },
  { rating: "4.8", name: "Anonymous", text: "Nice platform. Easy to book and the report was delivered on time. Content was well written and easy to understand even for a beginner like me." },
  { rating: "4.6", name: "Anonymous", text: "Decent experience. Some predictions matched, some were general. Still better than many free sites. Would try a longer personal session next time." },
  { rating: "4.8", name: "Anonymous", text: "Helpful guidance during a confusing phase. The astrologer was calm and gave me clarity without creating fear. Grateful for that approach." }
];

// --- REUSABLE IMAGE ERROR & EXTENSION FALLBACK ---
function handleImageError(img, basePath) {
  const extensions = ['.jpg', '.png', '.jpeg', '.webp', '.svg'];
  let step = parseInt(img.dataset.retryStep || '0', 10);
  if (step < extensions.length) {
    img.dataset.retryStep = (step + 1).toString();
    img.src = basePath + extensions[step];
  } else {
    // If all file extensions fail, hide image and show the inline SVG fallback
    img.style.display = 'none';
    const fallback = img.parentElement ? img.parentElement.querySelector('.image-fallback-svg') : null;
    if (fallback) fallback.style.display = 'flex';
  }
}

// --- APP CONTROLLERS ---

function toggleTheme() {
  const body = document.body;
  const isDark = body.classList.toggle('dark-theme');
  localStorage.setItem('celestial-theme', isDark ? 'dark' : 'light');
}

function initTheme() {
  const savedTheme = localStorage.getItem('celestial-theme');
  const body = document.body;
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
  } else {
    body.classList.remove('dark-theme');
  }
}

function showPage(pageId) {
  const pageMap = {
    home: 'index.html',
    rashis: 'rashi.html',
    grahas: 'grahas.html',
    upgrah: 'upgrah.html',
    bhavas: 'bhavas.html',
    nakshatras: 'nakshatras.html',
    numerology: 'numerology.html',
    reviews: 'reviews.html'
  };
  if (pageMap[pageId]) {
    window.location.href = pageMap[pageId];
  }
}

function toggleMobileMenu() {
  const navElement = document.getElementById('navbar-links');
  if (navElement) navElement.classList.toggle('mobile-open');
}

// --- RECURSIVE DIGIT SUM HELPER ---
function reduceToSingleDigit(num) {
  let sum = 0;
  const str = num.toString();
  for (let i = 0; i < str.length; i++) {
    const digit = parseInt(str[i], 10);
    if (!isNaN(digit)) sum += digit;
  }
  return sum > 9 ? reduceToSingleDigit(sum) : sum;
}

// --- 1. MOOLANK CALCULATOR (Birth Day: DD) ---
function calculateMoolank() {
  const inputVal = document.getElementById('moolank-day-input').value.trim();
  const resContainer = document.getElementById('moolank-result-container');
  if (!resContainer) return;

  if (!inputVal) {
    resContainer.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-secondary); font-style: italic;">Enter birth day (1-31) above...</p>`;
    return;
  }

  const dayNum = parseInt(inputVal, 10);
  if (isNaN(dayNum) || dayNum < 1 || dayNum > 31) {
    resContainer.innerHTML = `<p style="font-size: 0.85rem; color: #d32f2f; font-weight: 600;">Please enter a valid day between 1 and 31.</p>`;
    return;
  }

  // Step-by-step string
  let stepsStr = dayNum.toString();
  let currentVal = dayNum;
  if (currentVal > 9) {
    const d1 = Math.floor(currentVal / 10);
    const d2 = currentVal % 10;
    const sum1 = d1 + d2;
    stepsStr = `${currentVal} &rarr; ${d1}+${d2} = ${sum1}`;
    if (sum1 > 9) {
      const sd1 = Math.floor(sum1 / 10);
      const sd2 = sum1 % 10;
      const sum2 = sd1 + sd2;
      stepsStr += ` &rarr; ${sd1}+${sd2} = ${sum2}`;
      currentVal = sum2;
    } else {
      currentVal = sum1;
    }
  }

  const singleDigit = currentVal;
  const profile = NUMEROLOGY_DATA.find(n => n.number === singleDigit);

  resContainer.innerHTML = `
    <div style="animation: fadeIn 0.4s ease; margin-top: 1rem;">
      <div class="calc-result-number">${singleDigit}</div>
      <div class="calc-result-desc">Your Moolank (Birth Number)</div>
      <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 0.35rem 0;">
        Calculation: <strong>${stepsStr}</strong>
      </p>
      <p style="font-size: 0.85rem; color: var(--text-primary); margin-top: 0.5rem;">
        Ruled by <strong>${profile.planet}</strong>. ${profile.traits}.
      </p>
      <button class="btn-premium" style="padding: 0.45rem 1.1rem; font-size: 0.72rem; margin-top: 0.85rem;" onclick="scrollToNumCard(${singleDigit})">
        View Number ${singleDigit} Profile ✦
      </button>
    </div>
  `;
}

// --- 2. BHAGYANK CALCULATOR (Full DOB: DD/MM/YYYY) ---
function calculateBhagyank() {
  const inputVal = document.getElementById('bhagyank-date-input').value.trim();
  const resContainer = document.getElementById('bhagyank-result-container');
  if (!resContainer) return;

  if (!inputVal) {
    resContainer.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-secondary); font-style: italic;">Enter full birth date (DD/MM/YYYY)...</p>`;
    return;
  }

  // Extract all digits
  const digits = inputVal.replace(/\D/g, '');
  if (digits.length < 8) {
    resContainer.innerHTML = `<p style="font-size: 0.82rem; color: var(--text-secondary);">Please enter complete date (e.g. 07/10/2006)...</p>`;
    return;
  }

  let digitArray = [];
  let totalSum = 0;
  for (let i = 0; i < digits.length; i++) {
    const d = parseInt(digits[i], 10);
    digitArray.push(d);
    totalSum += d;
  }

  const step1Str = digitArray.join('+') + ` = ${totalSum}`;
  const finalSingle = reduceToSingleDigit(totalSum);
  let step2Str = '';
  if (totalSum > 9) {
    step2Str = ` &rarr; ${totalSum.toString().split('').join('+')} = ${finalSingle}`;
  }

  const profile = NUMEROLOGY_DATA.find(n => n.number === finalSingle);

  resContainer.innerHTML = `
    <div style="animation: fadeIn 0.4s ease; margin-top: 1rem;">
      <div class="calc-result-number">${finalSingle}</div>
      <div class="calc-result-desc">Your Bhagyank (Destiny Number)</div>
      <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 0.35rem 0;">
        Calculation: <strong>${step1Str}${step2Str}</strong>
      </p>
      <p style="font-size: 0.85rem; color: var(--text-primary); margin-top: 0.5rem;">
        Ruled by <strong>${profile.planet}</strong>. Guides your ultimate life destiny and opportunities.
      </p>
      <button class="btn-premium" style="padding: 0.45rem 1.1rem; font-size: 0.72rem; margin-top: 0.85rem;" onclick="scrollToNumCard(${finalSingle})">
        View Number ${finalSingle} Profile ✦
      </button>
    </div>
  `;
}

// --- 3. NAME ASTROLOGY (Exact Chaldean Mapping Table) ---
// A1 B2 C3 D4 E5 F8 G3 H5 I1 J1 K2 L3 M2 N5 O7 P1 Q1 R2 S3 T4 U6 V6 W6 X5 Y1 Z7
const CHALDEAN_MAP = {
  'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 8, 'G': 3, 'H': 5,
  'I': 1, 'J': 1, 'K': 2, 'L': 3, 'M': 2, 'N': 5, 'O': 7, 'P': 1,
  'Q': 1, 'R': 2, 'S': 3, 'T': 4, 'U': 6, 'V': 6, 'W': 6, 'X': 5,
  'Y': 1, 'Z': 7
};

function calculateNameAstrology() {
  const inputVal = document.getElementById('name-astrology-input').value;
  const resContainer = document.getElementById('name-result-container');
  if (!resContainer) return;

  const upperStr = inputVal.toUpperCase().replace(/[^A-Z]/g, '');
  if (!upperStr) {
    resContainer.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-secondary); font-style: italic;">Enter your name above to calculate...</p>`;
    return;
  }

  let tagsHtml = '';
  let sum = 0;
  let values = [];
  for (let i = 0; i < upperStr.length; i++) {
    const ch = upperStr[i];
    const val = CHALDEAN_MAP[ch] || 0;
    sum += val;
    values.push(val);
    tagsHtml += `<span class="letter-tag">${ch}: ${val}</span>`;
  }

  const finalSingle = reduceToSingleDigit(sum);
  let stepStr = `${values.join('+')} = ${sum}`;
  if (sum > 9) {
    stepStr += ` &rarr; ${sum.toString().split('').join('+')} = ${finalSingle}`;
  }

  const profile = NUMEROLOGY_DATA.find(n => n.number === finalSingle);

  resContainer.innerHTML = `
    <div style="animation: fadeIn 0.4s ease; margin-top: 0.75rem;">
      <div class="letter-breakdown-tags">${tagsHtml}</div>
      <div class="calc-result-number">${finalSingle}</div>
      <div class="calc-result-desc">Your Name Astrology Number (Naamank)</div>
      <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 0.35rem 0;">
        Calculation: <strong>${stepStr}</strong>
      </p>
      <p style="font-size: 0.85rem; color: var(--text-primary); margin-top: 0.5rem;">
        Resonates with <strong>${profile.planet}</strong>. Vibrational archetype: ${profile.traits}.
      </p>
      <button class="btn-premium" style="padding: 0.45rem 1.1rem; font-size: 0.72rem; margin-top: 0.85rem;" onclick="scrollToNumCard(${finalSingle})">
        View Number ${finalSingle} Profile ✦
      </button>
    </div>
  `;
}

function scrollToNumCard(num) {
  const card = document.getElementById(`num-card-${num}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.style.borderColor = "var(--accent-color)";
    card.style.boxShadow = "0 0 35px var(--accent-glow)";
    setTimeout(() => {
      card.style.borderColor = "";
      card.style.boxShadow = "";
    }, 2500);
  }
}

// --- REVIEWS RENDERING & FILTERING ---
let currentReviewFilter = 'all';

function renderReviews(filter = 'all') {
  currentReviewFilter = filter;
  const container = document.getElementById('reviews-grid-container');
  if (!container) return;

  const filtered = filter === 'all' 
    ? REVIEWS_DATA 
    : REVIEWS_DATA.filter(r => r.rating === filter);

  container.innerHTML = filtered.map(rev => {
    // Generate Star icons
    const numRating = parseFloat(rev.rating);
    let stars = '★★★★★';
    if (numRating < 4.8) {
      stars = '★★★★☆';
    }

    const initial = rev.name.charAt(0).toUpperCase();

    return `
      <div class="glass-card review-card">
        <div>
          <div class="review-header">
            <span class="review-rating-badge">${rev.rating} ★</span>
            <span class="review-stars">${stars}</span>
          </div>
          <p class="review-body-text">"${rev.text}"</p>
        </div>
        <div class="review-footer">
          <div class="reviewer-avatar">${initial}</div>
          <div class="reviewer-info">
            <span class="reviewer-name">${rev.name}</span>
            <span class="reviewer-tag">✦ Verified Seeker Consultation</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterReviews(rating) {
  const buttons = document.querySelectorAll('.review-filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    const onclickAttr = btn.getAttribute('onclick') || '';
    if (onclickAttr.includes(`'${rating}'`)) {
      btn.classList.add('active');
    }
  });
  renderReviews(rating);
}

// --- RENDERING ROUTINES FOR RASHIS, GRAHAS, UPGRAH, NAKSHATRAS, NUMEROLOGY ---

function renderRashis() {
  const container = document.getElementById('rashis-list-container');
  if (!container) return;
  
  container.innerHTML = RASHIS_DATA.map(rashi => {
    const elemClass = `element-${rashi.element.toLowerCase()}`;
    return `
      <div class="glass-card">
        <div class="rashi-card-header">
          <div>
            <h3 class="rashi-sanskrit">${rashi.sanskrit}</h3>
            <div class="rashi-english">${rashi.english}</div>
          </div>
          <div class="rashi-symbol">${rashi.symbol}</div>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">${rashi.description}</p>
        <div class="rashi-badge-container">
          <span class="element-badge ${elemClass}">${rashi.element}</span>
          <span class="element-badge" style="border-color: var(--card-border); color: var(--text-secondary);">${rashi.quality}</span>
        </div>
        <div class="rashi-details-list">
          <div class="rashi-detail-row">
            <span class="rashi-detail-label">Ruling Planet:</span>
            <span class="rashi-detail-val">${rashi.rulingPlanet}</span>
          </div>
          <div class="rashi-detail-row">
            <span class="rashi-detail-label">Dates:</span>
            <span class="rashi-detail-val">${rashi.dates}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderGrahas() {
  const container = document.getElementById('grahas-list-container');
  if (!container) return;
  
  container.innerHTML = GRAHAS_DATA.map(graha => `
    <div class="graha-card-horizontal">
      <div class="graha-left-panel">
        <div class="graha-image-frame">
          <img src="assets/${graha.id}.jpg" alt="${graha.english}" class="graha-portrait-img" onerror="handleImageError(this, 'assets/${graha.id}')" />
          <div class="graha-circle-symbol image-fallback-svg" style="display:none;">${graha.symbol}</div>
        </div>
        <div class="graha-name-wrapper">
          <h3 class="graha-sanskrit-name">${graha.sanskrit}</h3>
          <div class="graha-english-name">${graha.english}</div>
        </div>
      </div>
      <div class="graha-right-panel">
        <div>
          <p class="graha-bio-text">${graha.about}</p>
          <div class="graha-meta-grid">
            <div class="graha-meta-item"><div class="graha-meta-label">Gemstone</div><div class="graha-meta-value">${graha.gemstone}</div></div>
            <div class="graha-meta-item"><div class="graha-meta-label">Day</div><div class="graha-meta-value">${graha.day}</div></div>
            <div class="graha-meta-item"><div class="graha-meta-label">Color</div><div class="graha-meta-value">${graha.colour}</div></div>
            <div class="graha-meta-item"><div class="graha-meta-label">Metal</div><div class="graha-meta-value">${graha.metal}</div></div>
            <div class="graha-meta-item"><div class="graha-meta-label">Root (Jadi)</div><div class="graha-meta-value">${graha.root}</div></div>
            <div class="graha-meta-item" style="grid-column: span 2;"><div class="graha-meta-label">Domains</div><div class="graha-meta-value" style="font-size: 0.8rem; font-weight: 500;">${graha.domain}</div></div>
          </div>
        </div>
        <div class="graha-remedies-box">
          <div class="remedies-title">✦ 3 Remedies for Planetary Harmony</div>
          <ol class="remedies-list">
            <li>${graha.remedies[0]}</li>
            <li>${graha.remedies[1]}</li>
            <li>${graha.remedies[2]}</li>
          </ol>
        </div>
      </div>
    </div>
  `).join('');
}

function renderUpgrah() {
  const container = document.getElementById('upgrah-list-container');
  if (!container) return;

  container.innerHTML = UPGRAH_DATA.map(upg => `
    <div class="graha-card-horizontal">
      <div class="graha-left-panel">
        <div class="graha-image-frame">
          <img src="assets/${upg.imageKey}.jpg" alt="${upg.english}" class="graha-portrait-img" onerror="handleImageError(this, 'assets/${upg.imageKey}')" />
          <div class="graha-circle-symbol image-fallback-svg" style="display:none;">${upg.symbol}</div>
        </div>
        <div class="graha-name-wrapper">
          <h3 class="graha-sanskrit-name">${upg.sanskrit}</h3>
          <div class="graha-english-name">${upg.english}</div>
          <span class="upgrah-type-badge">${upg.category}</span>
        </div>
      </div>
      <div class="graha-right-panel">
        <div>
          <p class="graha-bio-text">${upg.about}</p>
          <div class="graha-meta-grid">
            <div class="graha-meta-item"><div class="graha-meta-label">Category Group</div><div class="graha-meta-value">${upg.category}</div></div>
            <div class="graha-meta-item"><div class="graha-meta-label">Associated Lord</div><div class="graha-meta-value">${upg.ruler}</div></div>
            <div class="graha-meta-item" style="grid-column: span 2;"><div class="graha-meta-label">Mathematical Calculation</div><div class="graha-meta-value" style="font-size: 0.82rem;">${upg.calculation}</div></div>
            <div class="graha-meta-item" style="grid-column: span 2;"><div class="graha-meta-label">Key Karmic Domains</div><div class="graha-meta-value" style="font-size: 0.82rem; font-weight: 500;">${upg.domain}</div></div>
          </div>
        </div>
        <div class="graha-remedies-box">
          <div class="remedies-title">✦ 3 Remedies for Upagraha Harmony</div>
          <ol class="remedies-list">
            <li>${upg.remedies[0]}</li>
            <li>${upg.remedies[1]}</li>
            <li>${upg.remedies[2]}</li>
          </ol>
        </div>
      </div>
    </div>
  `).join('');
}

let activeBhava = 1;
function updateBhavaDetails(number) {
  activeBhava = number;
  const svgButtons = document.querySelectorAll('.kundali-house-btn');
  svgButtons.forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.getAttribute('data-house'), 10) === number) {
      btn.classList.add('active');
    }
  });
  
  const houseData = BHAVAS_DATA.find(h => h.number === number);
  const panel = document.getElementById('bhava-detail-panel');
  if (!panel || !houseData) return;
  
  const goalClass = `goal-${houseData.category.toLowerCase()}`;
  panel.innerHTML = `
    <div class="glass-card bhava-detail-card" style="animation: fadeIn 0.4s ease;">
      <div class="bhava-title-row">
        <div class="bhava-name-wrap">
          <div class="bhava-number-badge">${houseData.number}</div>
          <div>
            <h3 class="bhava-sanskrit">${houseData.sanskrit}</h3>
            <div class="bhava-english">${houseData.english}</div>
          </div>
        </div>
        <span class="house-goal-badge ${goalClass}">${houseData.category}</span>
      </div>
      <p style="font-size: 1.05rem; font-family: var(--font-serif); font-style: italic; margin-bottom: 1.25rem;">"${houseData.alt}"</p>
      <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 1.75rem;">${houseData.description}</p>
      <div class="bhava-grid-stats">
        <div class="bhava-stat-item"><div class="bhava-stat-label">Significator (Karaka)</div><div class="bhava-stat-val">${houseData.significator}</div></div>
        <div class="bhava-stat-item"><div class="bhava-stat-label">Category Group</div><div class="bhava-stat-val">${houseData.category}</div></div>
        <div class="bhava-stat-item" style="grid-column: span 2;"><div class="bhava-stat-label">Key Areas Covered</div><div class="bhava-stat-val" style="font-size: 0.8rem; line-height: 1.5;">${houseData.keyAreas}</div></div>
      </div>
    </div>
  `;
}

let activeNakshatraFilter = "All";
function renderNakshatraFilters() {
  const container = document.getElementById('nakshatras-filter-container');
  if (!container) return;
  
  const planets = ["All", ...new Set(NAKSHATRAS_DATA.map(n => n.planet))];
  container.innerHTML = planets.map(p => {
    const activeClass = p === activeNakshatraFilter ? "active" : "";
    return `<button class="filter-btn ${activeClass}" onclick="setNakshatraFilter('${p}')">${p}</button>`;
  }).join('');
}

function setNakshatraFilter(planet) {
  activeNakshatraFilter = planet;
  renderNakshatraFilters();
  renderNakshatrasGrid();
}

function renderNakshatrasGrid() {
  const container = document.getElementById('nakshatras-grid-container');
  if (!container) return;
  
  const filtered = activeNakshatraFilter === "All" 
    ? NAKSHATRAS_DATA 
    : NAKSHATRAS_DATA.filter(n => n.planet === activeNakshatraFilter);
    
  container.innerHTML = filtered.map(nak => `
    <div class="glass-card" style="padding: 1.75rem;">
      <div class="nak-card-header">
        <div class="nak-id-badge">${nak.number}</div>
        <span class="nak-rashi-tag">${nak.rashi}</span>
      </div>
      <div class="nak-title-box">
        <h3 class="nak-sanskrit-name">${nak.sanskrit}</h3>
        <div class="nak-translit-name">${nak.transliteration}</div>
      </div>
      <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 1rem 0; line-height: 1.6;">${nak.about}</p>
      <div class="nak-body">
        <div class="nak-meta-row"><span class="nak-meta-label">Meaning:</span><span class="nak-meta-val" style="font-style: italic;">${nak.meaning}</span></div>
        <div class="nak-meta-row"><span class="nak-meta-label">Deity:</span><span class="nak-meta-val">${nak.deity}</span></div>
        <div class="nak-meta-row"><span class="nak-meta-label">Ruler:</span><span class="nak-meta-val" style="color: var(--accent-color); font-weight: 600;">${nak.planet}</span></div>
        <div class="nak-meta-row"><span class="nak-meta-label">Symbol:</span><span class="nak-meta-val">${nak.symbol}</span></div>
      </div>
    </div>
  `).join('');
}

function renderNumerology() {
  const container = document.getElementById('numerology-cards-container');
  if (!container) return;
  
  container.innerHTML = NUMEROLOGY_DATA.map(num => `
    <div class="glass-card" id="num-card-${num.number}">
      <div class="num-card-header">
        <div class="num-circle">${num.number}</div>
        <span class="num-ruler-tag">Ruler: ${num.planet}</span>
      </div>
      <p class="num-traits"><strong>Archetypes:</strong> ${num.traits}</p>
      <div class="num-metas">
        <div class="num-meta-row"><span class="num-meta-label">Lucky Colors:</span><span class="num-meta-val">${num.colors}</span></div>
        <div class="num-meta-row"><span class="num-meta-label">Gemstone:</span><span class="num-meta-val">${num.gemstones}</span></div>
        <div class="num-meta-row"><span class="num-meta-label">Metal:</span><span class="num-meta-val">${num.metal}</span></div>
        <div class="num-meta-row"><span class="num-meta-label">Lucky Day:</span><span class="num-meta-val" style="color: var(--accent-color); font-weight: 600;">${num.day}</span></div>
      </div>
    </div>
  `).join('');
}

// --- INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  if (document.getElementById('rashis-list-container')) renderRashis();
  if (document.getElementById('grahas-list-container')) renderGrahas();
  if (document.getElementById('upgrah-list-container')) renderUpgrah();
  if (document.getElementById('bhava-detail-panel')) updateBhavaDetails(1);
  if (document.getElementById('nakshatras-filter-container')) renderNakshatraFilters();
  if (document.getElementById('nakshatras-grid-container')) renderNakshatrasGrid();
  if (document.getElementById('numerology-cards-container')) renderNumerology();
  if (document.getElementById('reviews-grid-container')) renderReviews('all');
});
