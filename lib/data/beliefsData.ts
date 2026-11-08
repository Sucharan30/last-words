export interface BeliefItem {
  id: string;
  title: string;
  avestanName: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string; // Lucide icon identifier
  color: string;
}

export const beliefsData: BeliefItem[] = [
  {
    id: "good-thoughts",
    title: "Good Thoughts",
    avestanName: "Humata",
    shortDescription: "The pure mind that cultivates wisdom, benevolence, and clarity of intention.",
    fullDescription: "Humata represents the starting point of every ethical human choice. In Zoroastrian philosophy, evil begins in deceitful thoughts, while peace begins in a clear, reflective mind that seeks truth and dispels ignorance.",
    iconName: "Sparkles",
    color: "#D8AA55",
  },
  {
    id: "good-words",
    title: "Good Words",
    avestanName: "Hukhta",
    shortDescription: "Honest, constructive speech that heals, unifies, and speaks truth to power.",
    fullDescription: "Hukhta instructs believers that speech carries generative power. Truthful and compassionate words strengthen community bonds, while untruth and slander tear apart the moral fabric of society.",
    iconName: "MessageCircle",
    color: "#C66B35",
  },
  {
    id: "good-deeds",
    title: "Good Deeds",
    avestanName: "Huvarshta",
    shortDescription: "Active righteousness in the physical world through charity, ecological care, and service.",
    fullDescription: "Zoroastrianism is an active, world-affirming faith. Contemplation without constructive action is incomplete. Humata and Hukhta must culminate in tangible acts of philanthropy, justice, and support for the vulnerable.",
    iconName: "HeartHandshake",
    color: "#25234A",
  },
  {
    id: "cosmic-truth",
    title: "Cosmic Truth & Righteousness",
    avestanName: "Asha",
    shortDescription: "The divine cosmic order, universal law of harmony, and ethical truth.",
    fullDescription: "Asha is the foundational law upon which the universe was fashioned by Ahura Mazda. It represents the physical order of planets and seasons, as well as the moral law that guides human conscience toward balance and justice.",
    iconName: "Compass",
    color: "#D8AA55",
  },
  {
    id: "sacred-fire",
    title: "Sacred Fire & Light",
    avestanName: "Atash",
    shortDescription: "The living symbol of truth, spiritual warmth, and divine presence in creation.",
    fullDescription: "Fire is not an object of worship itself, but the supreme consecrated focal point for prayer. It embodies purity, dispels darkness, requires constant nourishment, and symbolizes the inner flame of the human soul.",
    iconName: "Flame",
    color: "#C66B35",
  },
  {
    id: "environmental-guardianship",
    title: "Sanctity of Nature",
    avestanName: "Amesha Spenta",
    shortDescription: "Veneration and protection of earth, pure waters, clean air, and living beings.",
    fullDescription: "Zoroastrianism is often celebrated by scholars as one of the world's earliest ecological religions. Pollution of running streams, degradation of fertile soils, or harming beneficial animals is considered a direct offense against cosmic creation.",
    iconName: "Leaf",
    color: "#25234A",
  },
];

