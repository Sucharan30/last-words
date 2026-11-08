import { Story } from '@/types';

export const sampleStories: Story[] = [
  {
    id: 's-dadar-sandalwood',
    title: 'The Scent of Sandalwood at Dadar Parsi Colony',
    slug: 'scent-of-sandalwood-dadar',
    short_description: 'Elder Ratan Irani remembers waking up at 5:30 AM to the ringing bells of the Agiary and the scent of sukhad drifting across the leafy lanes of Dadar.',
    content: `When I was eight years old in 1954, my grandfather would take my hand every morning before the sun peaked over the neem trees. Dadar Parsi Colony was quieter then; you could hear the distinct sound of the copper bell inside the Agiary striking the change of the Gah—the five divisions of the Zoroastrian day. Grandfather wore a crisp white Daglo and a velvet Feta hat. Before entering the hall, he would buy a slender stick of sandalwood from the vendor outside, wrap it in a fresh handkerchief, and guide me through the Kusti prayer.

"Listen to the fire, Ratan," he would whisper in Gujarati. "It does not demand anything of you except that you keep your thoughts as bright and clear as the flame." 

That single lesson guided me through forty years of working as an accountant and raising three children. We walked home past five-story buildings with broad wooden balconies, where elderly aunties were sprinkling chalk designs on the front stairs. Today, when I sit on the same bench in Five Gardens with my granddaughter on Sunday evenings, I tell her that our heritage is not just stone buildings; it is that warmth you feel when you choose kindness over pride, and truth over convenience.`,
    contributor_name: 'Ratan Irani',
    contributor_age: '78',
    contributor_location: 'Dadar Parsi Colony, Mumbai',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    category: {
      id: 'c1000000-0000-0000-0000-000000000001',
      name: 'Oral Histories & Elders',
      slug: 'oral-histories',
    },
    tradition_slug: 'sacred-fire',
    featured_image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    video_url: 'https://www.youtube.com/watch?v=placeholder-dadar-story',
    audio_url: 'https://example.com/audio/ratan-irani-interview.mp3',
    published: true,
    featured: true,
    created_at: '2026-10-15T09:30:00Z',
  },
  {
    id: 's-antique-gara',
    title: "Wearing My Mother's Antique Chinese Silk Gara",
    slug: 'wearing-mothers-antique-gara',
    short_description: 'Meher Ginwalla reflects on how an intricately hand-embroidered purple silk Gara connects four generations of women in her family.',
    content: `Tucked inside our fragrant cedar wardrobe in Pune was an heirloom that had travelled from Guangzhou to Navsari over a century ago: a royal purple crepe silk Gara embroidered with delicate white chrysanthemums, flying cranes, and pagodas. During the nineteenth-century trading expeditions between western India and Canton, Parsi merchants commissioned Chinese master embroiderers to create silk yards for their wives, giving birth to a unique Indo-Chinese-Parsi aesthetic.

When I married in 1982, my mother draped this nine-yard Gara around me in the traditional Parsi style, bringing the embroidered pallu forward across the right shoulder. 

"Meher," she told me as she adjusted the pleats, "every needle stitch on this border was sewn by someone across an ocean, carried across the sea on wooden ships, and worn by your great-grandmother when she was nineteen."

Even now, running my fingertips over the thousands of microscopic French knots (*khatri* stitches), I feel the breath and dreams of the women who stood in this fabric before me. It has outlived governments, wars, and decades of change. It is not just clothing; it is our migration diary woven in pure silk.`,
    contributor_name: 'Meher Ginwalla',
    contributor_age: '64',
    contributor_location: 'Navsari / Pune',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    category: {
      id: 'c1000000-0000-0000-0000-000000000002',
      name: 'Ceremonies & Rites',
      slug: 'ceremonies',
    },
    tradition_slug: 'lagan',
    featured_image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
    audio_url: 'https://example.com/audio/meher-ginwalla-interview.mp3',
    published: true,
    featured: true,
    created_at: '2026-10-18T14:15:00Z',
  },
  {
    id: 's-sunday-dhansak',
    title: 'Sunday Dhansak and the Echoes of Old Byculla',
    slug: 'sunday-dhansak-echoes-byculla',
    short_description: 'Cyrus Mistry describes the unwritten law of the Parsi household: Sundays belong to bubbling lentil pots, lively debates, and an afternoon siesta.',
    content: `In our home in Cusrow Baug, Colaba, Sunday lunch was never just food—it was an unshakeable cultural institution. My mother would begin preparing the masala at dawn: star anise, cinnamon, dried methi leaves, coriander seeds, and a generous dollop of homemade ginger-garlic paste. The aroma of pumpkin melting into Toor and Masoor daal signaled that everyone had to be home by 1:00 PM without fail.

Neighbors would pop in with stainless steel tiffin carriers to trade a bowl of our mutton Dhansak for their fresh prawn Patia. We would sit around the six-seater Burma teak table, crackling hot caramelized brown rice heaped high, with crispy onion rings and lemon wedges. 

My father would recount the legend of Sanjan and King Jadi Rana, while we all agreed that no matter where a Parsi travels in the world, the aroma of Sunday Dhansak will always guide him home. After that feast, the entire colony would slip into a blissful silence—our legendary Sunday Parsi siesta, when not even the telephone was allowed to ring!`,
    contributor_name: 'Cyrus Mistry',
    contributor_age: '71',
    contributor_location: 'Colaba, Mumbai',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    category: {
      id: 'c1000000-0000-0000-0000-000000000003',
      name: 'Culinary Heritage',
      slug: 'culinary',
    },
    tradition_slug: 'culinary-heritage',
    featured_image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    published: true,
    featured: true,
    created_at: '2026-10-22T11:00:00Z',
  },
  {
    id: 's-navjote-london',
    title: 'My Navjote in London: Carrying Persia Across Borders',
    slug: 'navjote-london-diaspora',
    short_description: 'Diana Engineer shares the feeling of standing before the Mobed in England, feeling the timeless weight of the sacred wool cord.',
    content: `Growing up in North London, my school friends had their Bar Mitzvahs and First Communions. When I turned nine, my parents booked the Zoroastrian Centre in Rayners Lane for my Navjote. I remember shivering slightly during the cold water cleansing prayer, but the moment the Mobed invested me with the pure white Sudreh, a profound stillness came over me.

As I tied the Kusti around my waist, making the square knots that symbolize our pledge to truth, I realized that although I had never set foot in ancient Persia, the words coming from my mouth—Ashem Vohu, Yatha Ahu Vairyo—had been whispered by my ancestors for more than three millennia. 

That afternoon, my grandmother gave me a small silver box containing my grandfather's prayer book. Distance cannot erase roots that run this deep. Being Zoroastrian in London isn't about isolation; it's about walking with the quiet strength of good thoughts, good words, and good deeds in everything I do.`,
    contributor_name: 'Diana Engineer',
    contributor_age: '29',
    contributor_location: 'London, UK',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    category: {
      id: 'c1000000-0000-0000-0000-000000000002',
      name: 'Ceremonies & Rites',
      slug: 'ceremonies',
    },
    tradition_slug: 'navjote',
    featured_image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    published: true,
    featured: false,
    created_at: '2026-10-25T16:20:00Z',
  },
  {
    id: 's-udvada-pilgrimage',
    title: 'The Road to Udvada: 1,200 Years of Consecrated Fire',
    slug: 'road-to-udvada-pilgrimage',
    short_description: 'Feroze Bharucha narrates the annual family drive through Gujarat to pay respects to the ancient Iranshah Atash Behram.',
    content: `Every December during the winter break, our family would load into our blue Ambassador car for the journey north from Mumbai toward the quiet coastal town of Udvada. The highway wound past salt pans and mango groves until we reached the village with its terracotta roof tiles, whitewashed colonial verandas, and quiet cobblestone alleys.

Stepping barefoot on the cool marble floors of the Iranshah Atash Behram, the outer world completely dissolves. You hear the deep, hypnotic resonance of the bronze bell tolling inside the sanctum. The Mobeds glide past like spirits in pristine white robes. 

Looking into the reflection of the silver Afarghan urn where the 1,200-year-old flame dances, my mother gently whispered: "Remember, Feroze, when our ancestors arrived at Sanjan with barely the clothes on their backs, they brought this flame with them through storms and sea. Whatever storms you face in life, you never let your flame die out." I carry that memory with me every single day.`,
    contributor_name: 'Feroze Bharucha',
    contributor_age: '52',
    contributor_location: 'Surat / Mumbai',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    category: {
      id: 'c1000000-0000-0000-0000-000000000004',
      name: 'Sacred Places & Architecture',
      slug: 'sacred-places',
    },
    tradition_slug: 'sacred-fire',
    featured_image: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?auto=format&fit=crop&w=1200&q=80',
    published: true,
    featured: false,
    created_at: '2026-10-30T10:10:00Z',
  },
];

