/**
 * CELESTIAL DIVYANSH — PERSONALIZED INTERPRETATIONS DATABASE
 * Sourced directly from Celestial Divyansh's traditional Vedic reference texts.
 */
(function (global) {
  'use strict';

  const PLANET_IN_SIGNS = {
    Sun: {
      Aries: "Courageous, energetic, ambitious and action-oriented. Skilled in debates, intellectual pursuits and scholarly arts. Enjoys challenges and adventurous activities. Possesses a strong physique and considerable strength; may be prone to blood- and bile-related ailments. Exalted Sun can confer authority and leadership.",
      Taurus: "Intelligent, practical, patient and socially skilled, with endurance to tolerate difficulties. Enjoys good food, clothing, perfumes and material comforts, plus appreciation for music and arts. May experience eye- or face-related sensitivities.",
      Gemini: "Intelligent, articulate, well-mannered and knowledgeable with a sweet way of speaking. Skilled in science, scriptures, astrology and intellectual subjects. Generous, adaptable and capable of handling varied responsibilities.",
      Cancer: "Emotionally sensitive, religious, dignified and perceptive of people and circumstances. Possesses leadership qualities and sweet speech, though may experience restlessness, pride or inner dissatisfaction.",
      Leo: "Courageous, authoritative, ambitious and powerful with strong leadership, enthusiasm and determination. Capable of overcoming opposition; can be intense, proud, outspoken and occasionally short-tempered. Associated with strength, fame and stability.",
      Virgo: "Intelligent, modest, soft-spoken and knowledgeable, often with a reserved personality. Naturally inclined toward writing, learning, music and practical service. Respectful toward teachers, elders and parents.",
      Libra: "Independent, outspoken and persistent, though may experience struggles involving recognition, finances, authority or maintaining harmony. May travel frequently and earn through trade or commerce.",
      Scorpio: "Intense, passionate, argumentative and strong-willed. May need to manage anger, secrecy or stubbornness and exercise caution around fire, sharp objects and conflicts with authority.",
      Sagittarius: "Intelligent, courageous, religious and devoted to spiritual practices, teachers and learned individuals. Respected by good people, with a generous, dignified personality and concern for relatives.",
      Capricorn: "Ambitious, restless and strongly driven by material goals, often involved in numerous activities and travel. May need to build emotional stability and steady family connections.",
      Aquarius: "Strong, capable and skilled in practical activities, though may feel internal dissatisfaction or stubbornness. Should guard against hasty speech and stress affecting the heart.",
      Pisces: "Sociable, respected and capable of overcoming enemies. Enjoys friendships, diplomatic speech and success, with potential gains through water-related or fluid enterprises."
    },
    Moon: {
      Aries: "Energetic, courageous, generous and grateful. Respected by influential people; may initially appear intense or assertive before becoming calm and peaceful.",
      Taurus: "Wealthy, generous, strong and pleasure-loving with a pure heart, practical mindset and sound decision-making. Well-mannered, influential and appreciative of comfort and luxury.",
      Gemini: "Intelligent, articulate, compassionate and adaptable with sweet speech and expressive eyes. Talented in music, communication and intellectual pursuits; persuasive and firm in decisions.",
      Cancer: "Hardworking, courageous, intelligent and religious with a straightforward heart and strong practical abilities. Enjoys travel and good friendships, though can be sensitive or short-tempered.",
      Leo: "Dignified, courageous, hardworking and respectful. Generally polite, forgiving and devoted to parents, though capable of intense anger when provoked.",
      Virgo: "Intelligent, attractive, generous and skilled in practical and creative activities like poetry, music or dance. Interested in traditional knowledge and travel.",
      Libra: "Diplomatic, compassionate, charming and socially skilled with gentle speech. Capable in business and trade, though may experience occasional emotional restlessness.",
      Scorpio: "Courageous, sincere and emotionally complex with strong pride and expressive eyes. Talented in music, poetry and arts, with deep attachment to the mother.",
      Sagittarius: "Courageous, intelligent, religious and generous with good judgment and a strong moral sense. Honest, dignified, energetic and skilled in artistic or technical pursuits.",
      Capricorn: "Intelligent, knowledgeable and emotionally attached to family and mother. Generous, compassionate and often musical, though can be strongly influenced by partners.",
      Aquarius: "Generous, intelligent, courageous and self-made with good judgment. Grateful and charitable, though can occasionally take a relaxed approach to routine duties.",
      Pisces: "Intelligent, courageous, thoughtful and articulate with a serious, knowledgeable personality. Appreciates music and arts, maintains close family ties, and is quick in action."
    },
    Mars: {
      Aries: "Courageous, powerful, ambitious and highly energetic with strong leadership qualities. Truthful, generous, assertive and passionate about competition and adventure.",
      Taurus: "Stubborn, outspoken and strongly driven by material desires. May possess musical talent, though should watch harsh speech and maintain harmony with siblings and relatives.",
      Gemini: "Attractive, intelligent, patient and versatile with interest in literature, craftsmanship and arts. Enjoys travel and is supportive of children, friends and relatives.",
      Cancer: "Sensitive and humble, yet may face domestic or residential shifts and emotional vulnerability. Can gain through agriculture, property or water-connected work.",
      Leo: "Courageous, powerful, ambitious and highly determined with a commanding personality. Hardworking and physically strong; should channel intensity constructively to avoid friction.",
      Virgo: "Intelligent, knowledgeable and detail-oriented with interest in scriptures, craftsmanship and practical skills. Particular about cleanliness and presentation.",
      Libra: "Ambitious, adventurous and competitive, often drawn to travel and commerce. Affectionate toward family and friends, though should avoid impulsive spending.",
      Scorpio: "Intense, determined, strategic and skilled in practical affairs, land, property and competition. Courageous and deeply attached to family, though should guard against secrecy or vengeance.",
      Sagittarius: "Courageous, hardworking and adventurous with endurance to succeed through persistent effort. Should temper harsh speech and impulsive decisions.",
      Capricorn: "Exalted Mars: disciplined, ambitious, courageous and highly capable. Associated with authority, leadership, wealth accumulation, resilience and social recognition.",
      Aquarius: "Independent and driven, though may need to cultivate patience, consistency and emotional discipline to avoid unnecessary arguments or scattered direction.",
      Pisces: "Sensitive, ambitious and sharp-minded, though may encounter periodic opposition or financial fluctuations before gaining recognition through sustained effort."
    },
    Mercury: {
      Aries: "Intelligent, competitive, adventurous and persuasive, with interest in writing and creative pursuits. Clever and adaptable, though should avoid impulsive speech or overspending.",
      Taurus: "Intelligent, confident, generous and practical with a stable temperament. Skilled in literature and intellectual subjects, with pleasant speech and appreciation for music and humour.",
      Gemini: "Intelligent, articulate, well-presented and communicative. Potential as a speaker, writer or scholar; values independence, hard work and a wide social circle.",
      Cancer: "Intelligent, creative and drawn to music, literature and poetry. Emotionally expressive and talkative, often gaining recognition through family or travel.",
      Leo: "Recognized for intelligence, communication and public presence. Independent and unconventional, sometimes charting a path distinct from family traditions.",
      Virgo: "Exalted Mercury: analytical, articulate, religious and disciplined. Excellent writing, literary, scientific and debating skills paired with practical wisdom.",
      Libra: "Intelligent, diplomatic, artistic and business-minded. Skilled in negotiation and craftsmanship; socially popular, though anger may flare and subside quickly.",
      Scorpio: "Sharp, strategic and investigative mind. Should cultivate transparency, financial discipline and steady communication to avoid unnecessary suspicion or disputes.",
      Sagittarius: "Intelligent, generous, courageous and knowledgeable in scriptures, philosophy and literature. Skilled speaker suited for teaching, advisory or scholarly roles.",
      Capricorn: "Practical and hardworking, though may need to build confidence and structured communication. Often fond of travel and independent observation.",
      Aquarius: "Unconventional intellectual outlook with curiosity for diverse philosophies. Benefits from cultivating consistency and clear decision-making.",
      Pisces: "Compassionate, adaptable, well-mannered and skilled in practical crafts. Enjoys travel and diverse connections; should stay disciplined in financial management."
    },
    Jupiter: {
      Aries: "Intelligent, courageous, influential and skilled in debates. Strong leadership and administrative potential; should temper impatience and high expenditure.",
      Taurus: "Generous, wealthy, religious and well-mannered with refined tastes. Devoted to traditional values, faithful, humble and often skilled in healing or advisory work.",
      Gemini: "Intelligent, knowledgeable and articulate, drawn to science, philosophy and literature. Skilled speaker, teacher or writer with a thoughtful, hardworking nature.",
      Cancer: "Exalted Jupiter: wise, religious, compassionate and well-respected. Strong moral character, generosity and good fortune in wealth, property and righteous conduct.",
      Leo: "Intelligent, courageous and authoritative with strong leadership qualities. Respected in administrative or influential circles and affectionate toward friends.",
      Virgo: "Intelligent, religious, disciplined and knowledgeable in scriptures, languages and craftsmanship. Generous, well-mannered and capable of handling complex responsibilities.",
      Libra: "Intelligent, diplomatic and socially respected, with potential gains through business, arts or foreign connections. Values hospitality and spiritual traditions.",
      Scorpio: "Knowledgeable, intelligent and skilled in deep research, philosophy and interpreting scriptures. Hardworking and influential; benefits from emotional balance.",
      Sagittarius: "Religious, generous, wise and devoted to higher learning. Suited for teaching, advisory, spiritual or scholarly roles, with an interest in travel and philosophy.",
      Capricorn: "Hardworking and resilient, though rewards may come slowly and require extra perseverance, self-confidence and disciplined planning.",
      Aquarius: "Possesses group leadership and organizational reach; should maintain ethical discipline, careful speech and grounded judgment.",
      Pisces: "Wise, religious, knowledgeable and respected. Deep interest in philosophy, governance, diplomacy and education; peaceful, generous and determined."
    },
    Venus: {
      Aries: "Passionate, assertive and bold in romantic desires. Independent and outspoken; benefits from cultivating patience and trust in partnerships.",
      Taurus: "Attractive, generous and pleasure-loving with refined tastes for beauty, jewellery and comforts. Caring, supportive of family and charitable.",
      Gemini: "Intelligent, charming, artistic and socially popular. Talented in literature, music, writing and creative expression with strong friendships.",
      Cancer: "Intelligent, compassionate, religious and emotionally sensitive. Peaceful, refined and respected, valuing comfort and meaningful relationships.",
      Leo: "Romantic, generous and fond of comfort and luxury. Affectionate toward relatives, helpful to others and respectful toward elders.",
      Virgo: "Intelligent, gentle, artistic and attentive to practical responsibilities. Soft-spoken and helpful, though may be overly self-critical in romance.",
      Libra: "Attractive, intelligent, diplomatic and skilled in business. Appreciates beauty, refinement and luxury; protective of loved ones and socially respected.",
      Scorpio: "Passionate, intense and emotionally deep in relationships. Benefits from transparency, emotional peace and balanced financial habits.",
      Sagittarius: "Attractive, intelligent, generous and religious. Diplomatic and communicative, often gaining respect through administration, family or charitable work.",
      Capricorn: "Cautious in finances, practical and capable of handling responsibilities. May be reserved in romantic expression and prefer mature, stable partnerships.",
      Aquarius: "Unconventional in romantic and aesthetic outlook with emotional restlessness. Benefits from grounding relationships in shared purpose and discipline.",
      Pisces: "Exalted Venus: generous, intelligent, compassionate and influential. Strong communication, wisdom, loyalty and refined artistic or social grace."
    },
    Saturn: {
      Aries: "Determined yet may face tests of patience, discipline and anger management. Success comes through steady consistency and emotional control.",
      Taurus: "Hardworking and focused on material security. Benefits from cultivating flexibility, careful speech and trustworthy social circles.",
      Gemini: "Hardworking and analytical, though may feel weighed down by duties. Benefits from straightforward communication and disciplined time management.",
      Cancer: "Gentle, sensitive and hardworking. Early life may bring emotional or domestic responsibilities, maturing into resilience and stability in adulthood.",
      Leo: "Serious, hardworking and drawn to writing or structured intellect. May carry heavy responsibilities; benefits from balancing ambition with warmth.",
      Virgo: "Analytical, practical and methodical. Careful before making decisions; often drawn to specialized work and charitable responsibilities.",
      Libra: "Exalted Saturn: disciplined, patient, intelligent and capable of lasting wealth and status, often through administration, scholarship or foreign connections.",
      Scorpio: "Intense, secretive and resilient. Benefits from letting go of stubbornness or excessive expenditure and channeling depth into research or discipline.",
      Sagittarius: "Thoughtful, disciplined and wise through experience. Respected in administration, education and family duties, with steady prosperity in later life.",
      Capricorn: "Hardworking, disciplined, intelligent and ambitious. Skilled in practical affairs and craftsmanship, earning respect and authority through persistence.",
      Aquarius: "Strongly ambitious and independent; benefits from maintaining consistency, clear focus and disciplined habits to complete started projects.",
      Pisces: "Thoughtful, disciplined, peaceful and ethical. Interested in arts, craftsmanship or specialized knowledge, with mature judgment and patience."
    },
    Rahu: {
      Aries: "Ambitious, courageous, competitive and driven to establish an independent identity. Unconventional leadership; watch impulsiveness.",
      Taurus: "Strongly attracted to wealth, luxury and material security, with sharp business instincts. Balance material ambition with contentment.",
      Gemini: "Curious, intelligent, communicative and adaptable with talent for languages, technology, writing and networking. Avoid over-complicating ideas.",
      Cancer: "Intense emotional desires, strong intuition and imagination. Seeks security and public influence; benefits from emotional grounding.",
      Leo: "Ambitious, charismatic and drawn to recognition, leadership, entertainment or public life. Guard against ego or excessive status-seeking.",
      Virgo: "Analytical, observant and detail-focused, suited for research, medicine, technology and problem-solving. Watch perfectionism and anxiety.",
      Libra: "Charming and drawn to partnerships, luxury, diplomacy and foreign connections. Maintain independence and clear judgment in relationships.",
      Scorpio: "Intense, investigative and drawn to psychology, research and hidden knowledge. Resilient through transformations; watch suspicion.",
      Sagittarius: "Adventurous and drawn to philosophy, foreign cultures and higher learning. Questions convention; stay open-minded.",
      Capricorn: "Ambitious, strategic and career-focused, skilled at navigating competitive institutions and authority. Keep ethics central.",
      Aquarius: "Unconventional, innovative and drawn to technology, science and large networks. Original thinker with unusual social circles.",
      Pisces: "Imaginative, intuitive and drawn to spirituality, arts and mysticism. Ground ideals in practical reality."
    },
    Ketu: {
      Aries: "Independent, courageous and self-reliant, acting without seeking external approval. Spiritually inclined; watch impatience.",
      Taurus: "Detached from conventional luxury despite practical resourcefulness. Gradually drawn toward simplicity and spiritual values.",
      Gemini: "Intuitive, unconventional intellect with quick grasp of complex subjects, languages or hidden knowledge. Prefers independent learning.",
      Cancer: "Emotionally sensitive yet internally detached, with strong intuition and interest in meditation and inner peace.",
      Leo: "Natural leadership ability without craving public validation. Independent, creative and spiritually introspective.",
      Virgo: "Analytical, observant and naturally inclined toward research, healing and specialized technical knowledge.",
      Libra: "Independent and thoughtful, seeking inner harmony rather than conventional social expectations in partnerships.",
      Scorpio: "Intense, intuitive and deeply interested in occult subjects, psychology, research and profound transformation.",
      Sagittarius: "Strong inclination toward spirituality, philosophy and independent truth-seeking beyond rigid institutions.",
      Capricorn: "Hardworking and disciplined yet detached from conventional status; prefers independent, meaningful work.",
      Aquarius: "Unconventional, intellectually detached and drawn to behind-the-scenes innovation, technology or humanitarian reform.",
      Pisces: "Deeply spiritual, intuitive, compassionate and introspective, drawn to meditation, mysticism and inner peace."
    }
  };

  const PLANET_IN_HOUSES = {
    Sun: {
      1: "Authoritative and strong-willed personality; relationships and finances abroad may require mindful balance.",
      2: "Potential for prosperity and material comforts, though family discussions and finances need diplomacy.",
      3: "Courageous, strong and ambitious; overcomes rivals and gains recognition from authorities.",
      4: "Honourable profession possible; may live away from birthplace and should nurture domestic peace.",
      5: "Intelligent, sharp-minded and drawn to Mantra Shastra or deep learning; give warm attention to children.",
      6: "Capable of defeating enemies and competition; generous toward friends.",
      7: "Partnerships require mutual respect and patience to avoid rivalry or restlessness.",
      8: "Interest in hidden or unconventional subjects and travel; benefits from steady discipline.",
      9: "Recognition for religious or charitable activities; keep humility at the center of beliefs.",
      10: "Strong potential for success, authority, recognition and prosperity in business or profession.",
      11: "Gains, leadership and influential connections through authorities and social standing.",
      12: "Can succeed in foreign lands or secluded professions; mind expenses and eye health."
    },
    Moon: {
      1: "Strong Moon grants an attractive, gentle personality; cultivate emotional steadiness.",
      2: "Prosperity, good health and appreciation for beauty and comfort; keep family ties balanced.",
      3: "Wealth through personal effort, disciplined spiritual nature and supportive siblings.",
      4: "Strong family support and eventual authority or influence after early-life lessons.",
      5: "Clear, creative mind, happiness through children and diverse financial gains.",
      6: "Overcomes competitors and obstacles effectively; nurture emotional warmth with mother.",
      7: "Affectionate partnership and gains through trade, business or foreign travel.",
      8: "Sensitive to health and emotional security; practice grounding to avoid unnecessary worry.",
      9: "Religious inclinations, faith, higher knowledge and support from mentors.",
      10: "Respected, supported by friends and authorities; adulthood brings steady recognition.",
      11: "Wealth, recognition and influence through trade and public associations.",
      12: "Compassionate, charitable and drawn to humanitarian welfare; watch expenses and eyesight."
    },
    Mars: {
      1: "Courageous, energetic and competitive; channel drive patiently and use caution around fire or sharp tools.",
      2: "Forceful speaking and debating ability; nurture gentle family communication and steady savings.",
      3: "Courage, physical strength, determination and wealth through personal effort.",
      4: "Energy for ambitious projects; manage domestic tempers and property matters calmly.",
      5: "Intense passions and strong vitality; balance impulsiveness in romance and creativity.",
      6: "Courageous, intelligent and capable of defeating strong competitors and obstacles.",
      7: "Partnerships need patience and mutual understanding; travel or work may bring temporary separation.",
      8: "Resilience through unexpected changes; exercise caution in risky ventures.",
      9: "Sharp, rational intelligence and strong independence; respect mentors and elders.",
      10: "Exceptional ambition, leadership and ability to rise to authority through self-effort.",
      11: "Strong competitive gains through trade and enterprise; stay mindful of finances.",
      12: "Watch unnecessary expenses and hidden rivalries; financial discipline is key."
    },
    Mercury: {
      1: "Intelligent, lively personality with natural talent for writing, speaking and learning.",
      2: "Articulate and financially resourceful; gains through knowledge, speech and business.",
      3: "Strong networking, negotiation and organizational skills for business ventures.",
      4: "Support from influential people; aptitude for administration, writing and communication.",
      5: "Creative intelligence and sharp financial judgment; keep decisions ethical and transparent.",
      6: "Analytical problem-solver who overcomes opponents through intellect; mind digestion.",
      7: "Attracts an intelligent, communicative partner; strong potential for wealth through partnerships.",
      8: "Longevity, intellectual curiosity and interest in research, mysteries and distant places.",
      9: "Intelligent, philosophical and drawn to Vedic knowledge, higher education and pilgrimages.",
      10: "Professional success through intelligence, administration, diplomacy and fair judgment.",
      11: "Wealth, social recognition and continuous gains through intellect and adaptability.",
      12: "Interest in spirituality, occult sciences, medicine or research; avoid over-worrying."
    },
    Jupiter: {
      1: "Attractive personality, wisdom, generosity and a respectable reputation.",
      2: "Interest in literature, education and eloquent speech; practice steady wealth retention.",
      3: "Good fortune and philosophical outlook; cultivate consistency in efforts and friendships.",
      4: "Prosperity, property, vehicles, domestic comfort and support from mother and mentors.",
      5: "Imaginative, logical and talented in writing or speaking; happiness through children.",
      6: "Strength to overcome competition; pay attention to health and maternal relatives.",
      7: "Impressive personality, intelligence and respectable social standing in partnerships.",
      8: "Spiritual wisdom and interest in higher knowledge through life's transitions.",
      9: "Fortune, religious devotion, respect for teachers and gains through noble conduct.",
      10: "Distinguished professional standing, authority, prosperity and generous hospitality.",
      11: "Strong organizational intelligence, prosperity and gains through influential networks.",
      12: "Interest in spirituality, foreign connections and charity; manage expenses wisely."
    },
    Venus: {
      1: "Attractive appearance, graceful manners, appreciation for beauty and generous nature.",
      2: "Soft-spoken, eloquent, artistic and capable of earning wealth through multiple sources.",
      3: "Supportive of friends and relatives with leadership qualities; nurture emotional openness.",
      4: "Domestic happiness, property, vehicles, refined lifestyle and maternal support.",
      5: "Romance, creativity, artistic or literary expression and happiness through children.",
      6: "Active in service or competitive fields; guard against excessive spending or debt.",
      7: "Attracts an affectionate, devoted partner; marriage and partnerships bring harmony.",
      8: "Longevity and gains through shared resources or inheritance after patient effort.",
      9: "Wealth, charitable nature, religious inclinations and financial resourcefulness.",
      10: "Success through public dealings and social connections; keep business expectations realistic.",
      11: "Prosperity, luxury, refined manners and influential social connections.",
      12: "Generous spending on charity, recreation and spirituality; maintain personal discipline."
    },
    Saturn: {
      1: "Serious, persistent and hardworking; patience unlocks lasting stability and self-mastery.",
      2: "May travel far from family for career; gains through industry, metals or practical trades.",
      3: "Achievements come through persistent effort and quiet endurance.",
      4: "Independent builder of emotional and material security; handle family duties patiently.",
      5: "Serious temperament; excels in organized sectors like banking, administration or systems.",
      6: "Exceptional endurance and ability to overcome enemies, competition and tough situations.",
      7: "Serious, committed approach to marriage and partnerships; patience brings durability.",
      8: "Reserved and cautious, developing deep resilience and insight into complex situations.",
      9: "Philosophical, disciplined outlook with interest in yoga, spirituality and duty.",
      10: "Steady, hard-earned professional authority and recognition through sustained effort.",
      11: "Longevity, organizational skill and long-term wealth through disciplined networks.",
      12: "Strong opportunities in foreign lands; disciplined effort overcomes expenses and isolation."
    },
    Rahu: {
      1: "Ambitious, unconventional and competitive; channel drive with self-control.",
      2: "Strong financial ambition and persuasive speech; maintain honesty and family harmony.",
      3: "Exceptional courage, determination and competitive edge in communication and travel.",
      4: "Strong desire for property and comforts; cultivate inner emotional steadiness.",
      5: "Unconventional, imaginative intellect drawn to creativity, speculation or unique fields.",
      6: "Remarkable ability to defeat competitors and excel in strategy and problem-solving.",
      7: "Unconventional or cross-cultural partnerships; nurture clarity and trust.",
      8: "Fascination with research, mysteries and occult; navigates sudden transformations.",
      9: "Impressive communication, curiosity for foreign cultures and unconventional philosophy.",
      10: "Powerful career ambition and success in unconventional or global fields; stay ethical.",
      11: "Strong gains through foreign connections, modern industries and influential networks.",
      12: "Foreign connections and interest in hidden subjects; persistence overcomes early obstacles."
    },
    Ketu: {
      1: "Introspective, independent and spiritually inclined; build grounded self-confidence.",
      2: "Spiritual values over materialism; keep speech gentle and finances structured.",
      3: "Courageous, independent and skilled in unconventional ways; communicate clearly.",
      4: "Emotionally independent and drawn to inner peace; may relocate frequently.",
      5: "Intuitive, analytical and spiritually inclined mind with unique creative insights.",
      6: "Resilient against competition and setbacks; drawn to healing, service or spirituality.",
      7: "Independent approach to partnerships; prioritize emotional presence and understanding.",
      8: "Deep interest in spirituality, occult and research; stay mindful of health and safety.",
      9: "Independent spiritual seeker with foreign opportunities and personal philosophy.",
      10: "Independent career path; succeeds through self-directed effort rather than status-chasing.",
      11: "Gains through multiple sources, intelligence and dignified personality.",
      12: "Strong spiritual inclination, detachment and charitable spirit; prioritize restful sleep."
    }
  };

  const CHARA_KARAKAS = {
    AK: {
      Sun: "Leadership, authority, and self-reliance; the core lesson is shedding ego, pride, and bossiness to lead with humility.",
      Moon: "Emotional depth, nurturing, and sensitivity; the lesson is building inner stability and telling real love apart from attachment.",
      Mars: "Drive, courage, and ambition; the lesson is mastering temper, aggression, and impatience.",
      Mercury: "Sharp intellect, adaptability, and speech; the lesson is staying honest and letting truth guide the mind.",
      Jupiter: "Wisdom, mentorship, and growth; the lesson is avoiding superiority and respecting different paths.",
      Venus: "Beauty, wealth, and partnership; the lesson is balancing desire with contentment.",
      Saturn: "Endurance, duty, and delayed rewards; the lesson is accepting slow timelines and heavy responsibility without bitterness."
    },
    AmK: {
      Sun: "Executive authority, government, administration, politics, law, surgery, and high-visibility leadership roles.",
      Moon: "Public-facing and caregiving work: psychology, healthcare, hospitality, food, real estate, and teaching.",
      Mars: "High-drive, competitive, or hands-on arenas: engineering, defense, police, sports, surgery, and investigation.",
      Mercury: "Information-heavy careers: commerce, accounting, analytics, IT/software, writing, journalism, and consulting.",
      Jupiter: "Counsel, ethics, and institutions: teaching, academia, judiciary/law, banking, and advisory roles.",
      Venus: "Aesthetics, relationships, and refinement: design, fashion, arts, entertainment, luxury retail, and hospitality.",
      Saturn: "Long-game craft and structure: operations, engineering, architecture, law, public systems, and social-justice work."
    },
    BK: {
      Sun: "Pride, leadership, and visible drive in siblings or mentors; strong pull toward public life.",
      Moon: "Emotional closeness, nurturing ties, and supportive friends or siblings; creative inclinations.",
      Mars: "Raw grit, directness, and competitive momentum; strong backup in a crisis.",
      Mercury: "Analytical, communicative, and adaptable peer/sibling dynamics; mentorship through teachers or analysts.",
      Jupiter: "Philosophical, ethical, and expansive guidance; siblings or gurus act as moral compasses.",
      Venus: "Harmony, aesthetics, diplomacy, and shared comforts with siblings or collaborators.",
      Saturn: "Duty, endurance, and sobering lessons through elders or siblings, maturing into resilience."
    },
    MK: {
      Sun: "Authoritative or prominent mother; strong emphasis on status and respect in the household.",
      Moon: "Deeply nurturing, emotionally attuned, and protective maternal bond.",
      Mars: "Fierce, independent, action-driven mother; decisive property or domestic energy.",
      Mercury: "Quick-witted, communicative, or youthful mother figure; a study-oriented home.",
      Jupiter: "Wise, ethical, or teacher-like mother; supportive moral and spiritual roots.",
      Venus: "Affectionate, artistic, and comfort-loving mother; aesthetically cared-for surroundings.",
      Saturn: "Disciplined, dutiful, or reserved mother; early responsibilities maturing into lasting stability."
    },
    PK: {
      Sun: "Leadership-oriented creativity and strong drive for mentorship and public recognition.",
      Moon: "Nurturing, emotionally attuned bonds with children/students; fluid creativity.",
      Mars: "Energetic, bold, competitive, or athletic progeny and decisive creative drive.",
      Mercury: "Witty, analytical, studious, or communicative progeny; strong aptitude for craft and teaching.",
      Jupiter: "Wise, ethical, philosophical, or spiritually inclined progeny and higher learning.",
      Venus: "Artistic, charming, aesthetic, or creative taste in design, music, and mentorship.",
      Saturn: "Disciplined, serious, mature, and structured creative work or responsibilities."
    },
    GK: {
      Sun: "Tests around authority figures or ego clashes, paired with leadership growth when grounded.",
      Moon: "Emotional volatility or overthinking alongside a strong caretaker streak for others.",
      Mars: "Direct clashes with rivals or impulsiveness that sharpen grit and drive.",
      Mercury: "Miscommunication or contract snafus balanced by sharp analytical problem-solving.",
      Jupiter: "Ideological clashes with institutions or slower payoffs that build real wisdom.",
      Venus: "Relationship or boundary lessons that deepen genuine self-worth.",
      Saturn: "Heavy responsibilities, delays, or burnout lessons that build durable staying power."
    },
    DK: {
      Sun: "Confident, authoritative, prideful, or status-conscious partner; watch for ego clashes.",
      Moon: "Caring, empathetic, emotionally tuned-in, and family-oriented partner.",
      Mars: "Competitive, bold, energetic, and protective partner.",
      Mercury: "Quick-witted, talkative, adaptable, and curious partner who thrives on banter.",
      Venus: "Affectionate, aesthetic, romantic, and comfort-loving partner.",
      Jupiter: "Generous, principled, wise, and guiding partner anchored in shared values.",
      Saturn: "Grounded, loyal, serious, and durable partnership that strengthens over decades."
    }
  };

  const NAKSHATRAS = {
    Ashwini: "The Intelligent Healer and Natural Pioneer — quick-minded, practical, progressive, independent, and helpful toward friends.",
    Bharani: "The Strong-Willed and Principled Individual — truthful, disciplined, patient, persevering, and guided by a strong sense of duty.",
    Krittika: "The Dignified Commander and Ambitious Achiever — authoritative, vital, direct, and appreciative of cleanliness and discipline.",
    Rohini: "The Refined, Influential and Prosperous Individual — composed, intelligent, generous, and appreciative of beauty and art.",
    Mrigashira: "The Researcher, Explorer and Gentle Communicator — affectionate, curious, adaptable, observant, and fond of travel.",
    Ardra: "The Ambitious Intellectual and Psychological Observer — assertive, versatile, commercially smart, with deep insight into human behavior.",
    Punarvasu: "The Virtuous, Compassionate and Knowledgeable Individual — humble, optimistic, philosophical, and naturally resilient.",
    Pushya: "The Wise Advisor and Responsible Leader — soft-hearted, intuitive, self-reliant, charitable, and suited for mentoring.",
    Ashlesha: "The Diplomatic Strategist and Penetrating Observer — sharp, observant, persuasive, and drawn to psychology, politics, or occult.",
    Magha: "The Royal, Dignified and Authoritative Personality — self-assured, generous, traditional, and respectful of heritage.",
    "Purva Phalguni": "The Artistic, Prosperous and Charismatic Individual — freedom-loving, creative, warm-spoken, and socially popular.",
    "Uttara Phalguni": "The Learned Teacher and Generous Patron — dependable, organized, hospitable, and strong in long-term partnerships.",
    Hasta: "The Resourceful Craftsman and Intelligent Advisor — enthusiastic, industrious, witty, practical, and skilled in technical or writing crafts.",
    Chitra: "The Creative Designer and Highly Intelligent Individual — intuitive, aesthetic, enterprising, and drawn to architecture or visual arts.",
    Swati: "The Independent, Diplomatic and Commercially Intelligent Native — modest, adaptable, scholarly, and freedom-loving.",
    Vishakha: "The Ambitious, Energetic and Influential Achiever — strategic, persuasive, determined, and skilled in leadership and debate.",
    Anuradha: "The Devoted, Friendly and Progressive Individual — loyal, hardworking, philosophical, and skilled at networking.",
    Jyeshtha: "The Self-Made Leader and Powerful Personality — observant, independent, protective, and decisive.",
    Mula: "The Original Thinker and Truth-Seeking Intellectual — straightforward, mentally active, and drawn to root-cause research.",
    "Purva Ashadha": "The Wise, Protective and Unyielding Personality — farseeing, humane, courageous, and enterprising.",
    "Uttara Ashadha": "The Methodical, Wise and Victorious Individual — ethical, systematic, deeply focused, and trustworthy.",
    Shravana: "The Scholarly Educator and Knowledgeable Communicator — wise, respectful of knowledge, adaptable, and strong in storytelling or teaching.",
    Dhanishta: "The Wealthy, Fearless and Socially Influential Individual — ambitious, self-willed, rhythmic, and analytical.",
    Shatabhisha: "The Independent Scientist and Natural Healer — tactful, meditative, analytical, and drawn to medicine, science, or research.",
    "Purva Bhadrapada": "The Serious Philosopher and Principled Intellectual — humane, loyal, financially intelligent, and deeply reflective.",
    "Uttara Bhadrapada": "The Mature, Patient and Philosophically Inclined Native — calm, charitable, spiritually inclined, and composed.",
    Revati: "The Compassionate, Intuitive and Spiritual Individual — empathetic, creative, dutiful, and spiritually oriented."
  };

  global.KundaliInterpretations = {
    PLANET_IN_SIGNS,
    PLANET_IN_HOUSES,
    CHARA_KARAKAS,
    NAKSHATRAS
  };
})(window);