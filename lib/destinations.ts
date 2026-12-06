import { PHOTOS } from './site'

/**
 * The places Source of Adventure runs trips to (the same six as the
 * adventure types). `category` matches the event categories, so "See dates"
 * opens the Adventures page filtered to that kind of trip. Distances are
 * approximate road distances from Nairobi.
 */
export const DESTINATIONS = [
  {
    slug: 'mt-kenya',
    name: 'Mt. Kenya',
    region: 'Central Kenya',
    activity: 'Trekking',
    category: 'Trekking',
    image: PHOTOS.mountain,
    focus: 'center 35%',
    text: 'Kenya’s highest mountain and a UNESCO World Heritage Site: bamboo and moorland on the way up, glacier views and Point Lenana for trekkers who go high.',
    facts: [
      ['From Nairobi', 'About 200 km'],
      ['Highest trekking peak', 'Point Lenana, 4,985 m'],
      ['Best for', 'Multi-day treks'],
    ],
  },
  {
    slug: 'sagana',
    name: 'Sagana',
    region: 'Tana River',
    activity: 'River rafting',
    category: 'Water Sports',
    image: PHOTOS.rafting,
    focus: 'center 45%',
    text: 'The upper Tana River near Sagana is where Kenya goes white-water rafting: rapids, river banks lined with trees, and an easy drive from the city.',
    facts: [
      ['From Nairobi', 'About 100 km'],
      ['On the water', 'White-water rapids'],
      ['Best for', 'A day out with friends'],
    ],
  },
  {
    slug: 'hells-gate',
    name: 'Hell’s Gate',
    region: 'Naivasha',
    activity: 'Rock climbing',
    category: 'Climbing',
    image: PHOTOS.climbing,
    focus: 'center 30%',
    text: 'A national park of red cliffs, a deep gorge and volcanic towers like Fischer’s Tower, one of the few parks in Kenya you can explore on foot or by bike.',
    facts: [
      ['From Nairobi', 'About 100 km'],
      ['Landmark', 'Fischer’s Tower'],
      ['Best for', 'Climbing and gorge walks'],
    ],
  },
  {
    slug: 'diani',
    name: 'Diani',
    region: 'South coast',
    activity: 'Cycling',
    category: 'Cycling',
    image: PHOTOS.diani,
    focus: 'center 60%',
    text: 'White sand and Indian Ocean water south of Mombasa: coastal rides, warm evenings and the beach to finish on.',
    facts: [
      ['From Mombasa', 'About 35 km'],
      ['Terrain', 'Flat coastal roads'],
      ['Best for', 'A coast weekend'],
    ],
  },
  {
    slug: 'lake-magadi',
    name: 'Lake Magadi',
    region: 'Southern Rift Valley',
    activity: 'Safari',
    category: 'Safari',
    image: PHOTOS.desert,
    focus: 'center 55%',
    text: 'A soda lake on the Rift Valley floor, pink with flamingos in season, with hot springs and some of the hottest, wildest scenery near Nairobi.',
    facts: [
      ['From Nairobi', 'About 110 km'],
      ['Look out for', 'Flamingos and hot springs'],
      ['Best for', 'A desert day trip'],
    ],
  },
  {
    slug: 'karura-forest',
    name: 'Karura Forest',
    region: 'Nairobi',
    activity: 'Forest exploration',
    category: 'Exploration',
    image: PHOTOS.forest,
    focus: 'center',
    text: 'A city forest of shaded trails, a waterfall and caves, right inside Nairobi. The easiest way to swap traffic for trees.',
    facts: [
      ['From the CBD', 'About 7 km'],
      ['Highlights', 'Waterfall and caves'],
      ['Best for', 'A half-day outing'],
    ],
  },
] as const
