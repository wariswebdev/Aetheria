/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Story, Soundscape, ProductItem } from '../types';

export const CURATED_STORIES: Story[] = [
  {
    id: 'art-of-slow-rituals',
    title: 'The Art of Slow Morning Rituals',
    category: 'RITUAL',
    readTime: '4 min read',
    excerpt: 'In a world aligned with speed, opting to spend the first twenty minutes of the day in absolute quietude is a radical act of self-care.',
    image: '/src/assets/images/aetheria_ceramic_1780558935510.png',
    date: 'June 04, 2026',
    content: [
      'To practice slow living is not to abandon modern progress, but to curate deliberate islands of stillness. The morning ritual is our most resilient anchor. Before parsing electronic text, before opening windows to global noise, we sit with ourselves.',
      'Allow the simple heating of water to become a sensory ceremony. Listen to the soft, rising hum of the kettle. Watch the steam unfurl in slow, twisting curls against the morning light. When water meets leaf or bean, inhale the release of essence.',
      'By holding a warm clay vessel in two hands, we ground our sensory attention. It tactilely binds us to the present. The warmth flows through fingers, reminding us that we are here, in this room, inside this single breath. This is where Aetheria begins.'
    ]
  },
  {
    id: 'living-with-natural-textiles',
    title: 'Woven Ease: Living with Natural Textiles',
    category: 'SPACE',
    readTime: '5 min read',
    excerpt: 'Discover why raw, organic flax linen represents more than just material comfort—it is a tactile philosophy of organic impermanence.',
    image: '/src/assets/images/aetheria_linen_1780558952684.png',
    date: 'May 28, 2026',
    content: [
      'There is a quiet honesty in the weave of authentic flax linen. It does not demand perfection. It refuses to stay pressed, celebrating its natural crinkles as lines of character, much like the human face or the barks of elder trees.',
      'Linen is among the oldest cultivated fibers on Earth, breathing with the climate, cooling the skin in midday heat and insulating during crisp evenings. It is a regenerative crop that requests minimal water, growing resiliently in healthy European soil.',
      'Sinking into bedsheets or wrapping of natural flax drape is an invitation to release stiffness. In letting our materials be relaxed, we permit our bodies to do the same. A home dressed in organic linen is a sanctuary of unfiltered, peaceful eases.'
    ]
  },
  {
    id: 'forest-bathing-sylvan-calm',
    title: 'Shinrin-Yoku: Finding Sylvan Calm',
    category: 'NATURE',
    readTime: '6 min read',
    excerpt: 'Step beneath the emerald canopy. Explore the ancient Japanese practice of forest bathing and the healing science of sylvan immersion.',
    image: '/src/assets/images/aetheria_forest_1780558976935.png',
    date: 'May 15, 2026',
    content: [
      'The Japanese phrase "Shinrin-Yoku" translates literally to "bathing in the atmosphere of the forest." It is not a hike, nor an exercise. It is a fully present, multi-sensory immersion beneath the canopy of trees.',
      'Trees release aromatic volatile compounds called phytoncides. These natural defenses protect them from insects and pathogens. When we inhale them, science shows our natural killer (NK) white blood cells increase, lowering cortisol and blood pressure.',
      'Step softly on the damp humus. Observe the intricate details of moss on bark, the slow crawl of ferns, and the golden sunbeams filtering through leaves like liquid amber. Under the trees, the mental static dissolves, replaced by sylvan peace.'
    ]
  },
  {
    id: 'geometry-of-silence',
    title: 'The Silent Geometry of Empty Spaces',
    category: 'ARCHITECTURE',
    readTime: '3 min read',
    excerpt: 'Embracing "Ma" — the Japanese concept of negative paper space and spiritual intervals that allow our environments to breathe.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
    date: 'April 30, 2026',
    content: [
      'In traditional Japanese aesthetic theory, "Ma" is defined as the pure void, the interval between objects, or the pause in time. It is not an empty lack of substance, but the vital space that gives meaning to the design surrounding it.',
      'A room crowded with digital trinkets and active visual cues leaves no margin for the mind to wander. When we remove, we create room for thought, room for light to march across the floorboards, room for wind to move through our curtains.',
      'To design an editorial home is to be courageous with emptiness. Leave a wall bare. Leave a corner unoccupied. Allow a single wild slip of wildflower in a clay pot to hold the visual weight, surrounded by beautiful, restorative silence.'
    ]
  }
];

export const AMBIENT_SOUNDSCAPES: Soundscape[] = [
  {
    id: 'sylvan-wind',
    title: 'Sylvan Gale',
    description: 'An organic wind simulation rustling through birch canopies and tall grass.',
    synthType: 'wind',
    icon: 'Wind'
  },
  {
    id: 'porch-rain',
    title: 'Summer Drizzle',
    description: 'Rhythmic, gentle rain cascading onto slate pathways and warm timber decks.',
    synthType: 'rain',
    icon: 'CloudRain'
  },
  {
    id: 'ocean-swell',
    title: 'Tidal Rhythm',
    description: 'Low-frequency rhythmic ocean swell mimicking natural breathing patterns.',
    synthType: 'ocean',
    icon: 'Waves'
  },
  {
    id: 'singing-bowl',
    title: 'Chime & Bowl',
    description: 'Resonating sound of a handcrafted bronze singing bowl to focus attention.',
    synthType: 'bowl',
    icon: 'Bell'
  }
];

export const ARTISAN_COLLECTION: ProductItem[] = [
  {
    id: 'earth-cup',
    name: 'Atelier Earth Mug',
    category: 'Ceramic',
    price: '$42',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    description: 'Individually thrown chamotte stoneware with a warm speckle. Finished in raw matte ash glaze.'
  },
  {
    id: 'flax-drape',
    name: 'Washed Linen Drape',
    category: 'Textile',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop',
    description: '100% Belgian flax linen. Pre-washed with volcanic stones for an incredibly soft, lived-in feel.'
  },
  {
    id: 'woodsmoke-candle',
    name: 'Sugi Pine Candle',
    category: 'Scent',
    price: '$38',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop',
    // Let's use a nice unsplash link for an elegant jar candle
    // Let's update with nice Unsplash photos for candles and botanicals
    description: 'Hand-poured soy wax infused with charred pine, oakmoss, and amber resin. Cotton wick.'
  },
  {
    id: 'botanical-oil',
    name: 'Hinoki Sylvan Oil',
    category: 'Wellness',
    price: '$48',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop',
    description: 'Distilled essential oils of Hinoki cypress, cedar boughs, and vetiver root in jojoba carrier.'
  }
];
