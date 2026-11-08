-- ==============================================================================
-- THE LAST WORDS – GENERATIONS EXCHANGE
-- Seed Data: Authentic Zoroastrian & Parsi Cultural Heritage Content
-- ==============================================================================

-- 1. Insert Categories
INSERT INTO public.categories (id, name, slug, description) VALUES
('c1000000-0000-0000-0000-000000000001', 'Oral Histories & Elders', 'oral-histories', 'Recollections and lived memories told by community elders'),
('c1000000-0000-0000-0000-000000000002', 'Ceremonies & Rites', 'ceremonies', 'The sacred milestones that mark a Zoroastrian life journey'),
('c1000000-0000-0000-0000-000000000003', 'Culinary Heritage', 'culinary', 'Recipes, aromas, and Sunday feasts passed through generations'),
('c1000000-0000-0000-0000-000000000004', 'Sacred Places & Architecture', 'sacred-places', 'Agiaries, Atash Behrams, and historical colonies'),
('c1000000-0000-0000-0000-000000000005', 'Community & Migration', 'community-migration', 'The historic voyage from ancient Persia to Sanjan and across the diaspora')
ON CONFLICT (slug) DO NOTHING;

-- 2. Insert Traditions
INSERT INTO public.traditions (id, title, slug, subtitle, description, content, historical_significance, key_elements, image_url, category) VALUES
(
    't1000000-0000-0000-0000-000000000001',
    'Navjote Ceremony',
    'navjote',
    'The Sacred Initiation into the Zoroastrian Faith',
    'The Navjote is the formal initiation of a Zoroastrian child, usually between the ages of seven and twelve, into the religious fold.',
    'During the Navjote ceremony, the child undergoes a sacred cleansing ritual (Nahan) before being invested with two essential spiritual garments: the Sudreh (a pure white muslin undershirt featuring the *Gireban* or "pocket of good deeds") and the Kusti (a sacred woolen cord woven from seventy-two strands of pure lamb''s wool). As the officiating Mobed (priest) leads the prayers, the child learns to tie and untie the Kusti while reciting the Din no Kalmo and Hormazd Khodai prayers. From this moment onward, the young Zoroastrian takes personal moral accountability for following the threefold path of Humata (Good Thoughts), Hukhta (Good Words), and Huvarshta (Good Deeds).',
    'The practice dates back thousands of years to ancient Iranian traditions. When Zoroastrian refugees settled in Gujarat, India, the ritual was carefully preserved as the core boundary of community belonging and spiritual identity.',
    ARRAY['Sudreh (white undershirt)', 'Kusti (72-strand wool cord)', 'Nahan (spiritual bath)', 'Patet (prayer of repentance)', 'Sagan (auspicious vermillion mark & garland)'],
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    'ceremonies'
),
(
    't1000000-0000-0000-0000-000000000002',
    'Jamshedi Navroz & Pateti',
    'navroz',
    'Welcoming the Spring Equinox & Spiritual Renewal',
    'Navroz marks the Zoroastrian New Year, celebrated on the vernal equinox as nature awakens and good triumphs over spiritual darkness.',
    'Celebrated on or around March 21st, Jamshedi Navroz honors King Jamshed of ancient Persian mythology, who established the festival. Homes are meticulously cleaned, doorways are decorated with intricate chalk *rangoli* patterns, and fresh garlands of fragrant tuberoses and jasmine are hung. Families lay out the *Haft-Seen* table or traditional Parsi Ses (a silver tray bearing rosewater, raw rice, batasa sweets, betel leaves, and a pomegranate). The day is filled with visits to the Agiary to offer sandalwood (*sukhad*) to the sacred fire, followed by warm embraces with the traditional greeting: "Navroz Mubarak!"',
    'Navroz is one of the oldest living cultural celebrations on earth, recognized by UNESCO as intangible cultural heritage shared across Iran, Central Asia, and the worldwide Parsi diaspora.',
    ARRAY['Ses (silver ceremonial tray)', 'Sandalwood offerings', 'Chalk rangoli at thresholds', 'Ravo & Falooda delicacies', 'Toran (flower garlands)'],
    'https://images.unsplash.com/photo-1514517521153-1be72277b32f?auto=format&fit=crop&w=1200&q=80',
    'festivals'
),
(
    't1000000-0000-0000-0000-000000000003',
    'Lagan: Parsi Wedding Traditions',
    'lagan',
    'Sacred Vows, the Achhu Michhu, and the White Curtain',
    'A Parsi wedding is a celebration of spiritual union, family harmony, and joyous hospitality steeped in historical symbolism.',
    'The wedding ceremony typically takes place at dusk in a Baug (an open-air community courtyard). It begins with the *Achhu Michhu* ritual, where elderly women circle the couple with a tray containing an egg, betel leaf, coconut, and water to banish negative energies. The bride and groom sit opposite each other with a white cloth curtain (*Parda*) held between them. While priests chant ancient Avestan blessings and circle the couple seven times with raw yarn, the curtain is dropped at a climactic moment, and the couple showers each other with rice grains. The ceremony concludes with the *Ashirwad* (benediction in Pazand and Sanskrit) and a legendary feast served on banana leaves.',
    'Parsi wedding traditions reflect a rich synthesis: ancient Persian blessings combined with customs adapted during centuries of peaceful coexistence in Gujarat.',
    ARRAY['Achhu Michhu ritual', 'Parda (white curtain)', 'Ashirwad (blessing chant)', 'Banana leaf Patra feast', 'Gara silk sarees & Daglo coats'],
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    'ceremonies'
),
(
    't1000000-0000-0000-0000-000000000004',
    'Atash: The Eternal Sacred Fire',
    'sacred-fire',
    'The Living Spark of Ahura Mazda''s Divine Order (Asha)',
    'In Zoroastrianism, fire is not worshipped as an idol; rather, it is reverenced as the purest physical representation of Ahura Mazda''s divine wisdom, truth, and spiritual warmth.',
    'Fire temples are categorized into three grades of sanctity: Atash Dadgah, Atash Adaran, and the highest, Atash Behram (Fire of Victory). An Atash Behram requires the ritual gathering and purification of sixteen distinct fires—including fire from a burning hearth, lightning, metalworkers, and a funeral pyre—consecrated through hundreds of hours of continuous prayers. Inside the sanctum (*Keblah*), the fire rests in a giant silver urn (*Afarghan*), tended only by initiated priests who wear a white cloth (*Padan*) over their mouths so their breath does not diminish its ritual purity. Visitors wash their hands and faces, untie and retie their Kusti, and offer dry sandalwood to the flames.',
    'The Iranshah Atash Behram in Udvada, Gujarat, has been continuously burning for over 1,200 years, making it the oldest continually consecrated sacred fire in the Parsi tradition.',
    ARRAY['Afarghan (large bronze/silver urn)', 'Sukhad & Loban (sandalwood & frankincense)', 'Padan (mouth veil worn by Mobeds)', 'Bell ringing during the 5 Gahs', 'Kusti prayers at the threshold'],
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    'prayers'
),
(
    't1000000-0000-0000-0000-000000000005',
    'Parsi Culinary Traditions',
    'culinary-traditions',
    'The Sweet, Sour, and Spicy Symphony of Parsi Tables',
    'Parsi cuisine is world-renowned for its harmonious marriage of ancient Persian flavors—like dry fruits, vinegar, and jaggery—with Gujarati spices and coastal Indian seafood.',
    'No Parsi celebration is complete without *Dhansak*, a slow-cooked stew of four types of lentils, mutton or chicken, and pumpkin, served over fragrant brown caramelized rice with small mutton meatballs (*kavabs*). For celebratory milestones, the iconic *Patra ni Machhi* takes pride of place: fresh Pomfret fish fillets coated in a vibrant green chutney of fresh coconut, coriander, mint, green chilies, and cumin, carefully wrapped in banana leaves and gently steamed. Desserts feature *Lagan nu Custard*, rich with condensed milk and nutmeg, and *Ravo*, a semolina pudding garnished with toasted almonds and raisins.',
    'The unique culinary balance of *Khatu-Meethu-Teekhu* (sour, sweet, and spicy) reflects the Parsi philosophy of joy, abundance, and communal sharing at every meal.',
    ARRAY['Dhansak with caramelized rice', 'Patra ni Machhi in banana leaves', 'Sali Boti (lamb with matchstick potato chips)', 'Lagan nu Custard', 'Raspberry soda'],
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    'food'
)
ON CONFLICT (slug) DO NOTHING;

-- 3. Insert Stories
INSERT INTO public.stories (id, title, slug, short_description, content, contributor_name, contributor_age, contributor_location, tradition_slug, featured_image, published, featured) VALUES
(
    's1000000-0000-0000-0000-000000000001',
    'The Scent of Sandalwood at Dadar Parsi Colony',
    'scent-of-sandalwood-dadar',
    'Elder Ratan Irani remembers waking up at 5:30 AM to the ringing bells of the Agiary and the scent of sukhad drifting across the leafy lanes of Dadar.',
    'When I was eight years old in 1954, my grandfather would take my hand every morning before the sun peaked over the neem trees. Dadar Parsi Colony was quieter then; you could hear the distinct sound of the copper bell inside the Agiary striking the change of the Gah—the five divisions of the Zoroastrian day. Grandfather wore a crisp white Daglo and a velvet Feta hat. Before entering the hall, he would buy a slender stick of sandalwood from the vendor outside, wrap it in a fresh handkerchief, and guide me through the Kusti prayer.\n\n"Listen to the fire, Ratan," he would whisper in Gujarati. "It does not demand anything of you except that you keep your thoughts as bright and clear as the flame." That single lesson guided me through forty years of working as an accountant and raising three children. Today, when I see my granddaughter sitting by the computer, I tell her that our heritage is not just stone buildings; it is that warmth you feel when you choose kindness over pride.',
    'Ratan Irani',
    '78',
    'Dadar Parsi Colony, Mumbai',
    'sacred-fire',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    true,
    true
),
(
    's1000000-0000-0000-0000-000000000002',
    'Wearing My Grandmother''s Antique Gara Saree',
    'wearing-grandmothers-antique-gara',
    'Meher Ginwalla reflects on how an intricately hand-embroidered Chinese silk Gara connects three generations of women in her family.',
    'Tucked inside our cedar wardrobe in Pune was an heirloom that had travelled from Guangzhou to Navsari over a century ago: a royal purple crepe silk Gara embroidered with delicate white chrysanthemums, flying cranes, and pagodas. During the nineteenth-century opium and cotton trade, Parsi merchants had commissioned Chinese master craftsmen to embroider sarees for their wives, giving birth to a unique Indo-Chinese-Parsi aesthetic.\n\nWhen I married in 1982, my mother draped this nine-yard Gara around me in the traditional Parsi style, with the pallu brought forward over the right shoulder. Even now, running my fingers over the thousands of microscopic French knots (*khatri* stitches), I feel the breath and dreams of the women who wore it before me. It is more than cloth; it is our migration diary woven in pure silk.',
    'Meher Ginwalla',
    '64',
    'Navsari / Pune',
    'lagan',
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
    true,
    true
),
(
    's1000000-0000-0000-0000-000000000003',
    'Sunday Dhansak: The Sacred Family Gathering',
    'sunday-dhansak-family-gathering',
    'Cyrus Mistry describes the unwritten law of the Parsi household: Sundays belong to bubbling lentil pots, laughter, and an afternoon siesta.',
    'In our home in Cusrow Baug, Colaba, Sunday lunch was never just food—it was an unshakeable cultural institution. My mother would begin preparing the masala at dawn: star anise, cinnamon, dried methi leaves, coriander seeds, and a generous dollop of homemade ginger-garlic paste. The aroma of pumpkin melting into Toor and Masoor daal signaled that everyone had to be home by 1:00 PM.\n\nNeighbors would pop in with stainless steel tiffin carriers to trade a bowl of our mutton Dhansak for their fresh prawn Patia. We would sit around the six-seater Burma teak table, crackling hot caramelized brown rice heaped high, with crispy onion rings and lemon wedges. My father would tell stories of Sanjan and the King Jadi Rana, while we all agreed that no matter where a Parsi travels in the world, the smell of Dhansak will always guide him home.',
    'Cyrus Mistry',
    '71',
    'Colaba, Mumbai',
    'culinary-traditions',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    true,
    true
),
(
    's1000000-0000-0000-0000-000000000004',
    'My Navjote in London: Carrying Persia in the Diaspora',
    'navjote-in-london-diaspora',
    'Diana Engineer shares the feeling of standing before the Mobed in England, feeling the timeless weight of the sacred wool cord.',
    'Growing up in North London, my school friends had their Bar Mitzvahs and First Communions. When I turned nine, my parents booked the Zoroastrian Centre in Rayners Lane for my Navjote. I remember shivering slightly during the cold water cleansing prayer, but the moment the Mobed invested me with the pure white Sudreh, a profound stillness came over me.\n\nAs I tied the Kusti around my waist, making the square knots that symbolize our pledge to truth, I realized that although I had never set foot in ancient Persia, the words coming from my mouth—Ashem Vohu, Yatha Ahu Vairyo—had been whispered by my ancestors for more than three millennia. That afternoon, my grandmother gave me a small silver box containing my grandfather''s prayer book. Distance cannot erase roots that run this deep.',
    'Diana Engineer',
    '29',
    'London, UK',
    'navjote',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    true,
    false
)
ON CONFLICT (slug) DO NOTHING;

-- 4. Insert Daily Game Puzzles
INSERT INTO public.game_puzzles (puzzle_date, starting_word, target_word, difficulty, min_steps, hint) VALUES
('2026-11-08', 'COLD', 'FIRE', 'moderate', 5, 'Step from cold to cord, then core, care, and dire to find the sacred flame!'),
('2026-11-09', 'HOPE', 'FIRE', 'moderate', 5, 'Transform hope into home, hole, sole, sire, and reach fire.'),
('2026-11-10', 'PURE', 'FIRE', 'beginner', 3, 'Purity of thought leads directly toward fire: PURE -> PORE -> FORE -> FIRE.'),
('2026-11-11', 'DAWN', 'FIRE', 'challenging', 6, 'From the dawn of creation to the divine fire.'),
('2026-11-12', 'LEAP', 'FIRE', 'moderate', 5, 'Leap through the chain of single letter transformations.')
ON CONFLICT (puzzle_date) DO UPDATE SET
    starting_word = EXCLUDED.starting_word,
    target_word = EXCLUDED.target_word,
    hint = EXCLUDED.hint;

