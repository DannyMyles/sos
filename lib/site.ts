/**
 * Site-wide navigation and service content, shared by the header, footer and
 * pages so every link points to the same place.
 */
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Adventures', path: '/adventures' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'Calendar', path: '/calendar' },
  { name: 'Activities', path: '/activities' },
  { name: 'Fitness', path: '/aerobics' },
  { name: 'Shop', path: '/shop' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
] as const

export const SERVICES = [
  {
    key: 'adventures',
    name: 'Group Adventures',
    href: '/adventures',
    blurb: 'Rafting, climbing, cycling and safaris on fixed dates. Pick a trip, bring your crew and confirm on WhatsApp.',
    cta: 'See adventures',
  },
  {
    key: 'private',
    name: 'Private & Corporate Trips',
    href: '/contact',
    blurb: 'Your team, club or friends on an adventure built around your date and group size.',
    cta: 'Plan a trip',
  },
  {
    key: 'activities',
    name: 'Outdoor Activities',
    href: '/activities',
    blurb: 'Nature walks, rock climbing, wildlife photography and survival skills.',
    cta: 'Explore activities',
  },
  {
    key: 'aerobics',
    name: 'Adventure Fitness',
    href: '/aerobics',
    blurb: 'Train for the trail with outdoor HIIT, trail running, bootcamp and yoga, led by certified coaches.',
    cta: 'View classes',
  },
] as const

/**
 * Adventure types, matching the categories used for events in the admin, so
 * each tile opens the Adventures page filtered to that type.
 */
export const ADVENTURE_TYPES = [
  { category: 'Trekking', name: 'Trekking', place: 'Mt. Kenya', image: 'mountain' },
  { category: 'Water Sports', name: 'River Rafting', place: 'Sagana', image: 'rafting' },
  { category: 'Climbing', name: 'Rock Climbing', place: 'Hell’s Gate', image: 'climbing' },
  { category: 'Cycling', name: 'Cycling', place: 'Diani', image: 'cycling' },
  { category: 'Safari', name: 'Safari', place: 'Lake Magadi', image: 'desert' },
  { category: 'Exploration', name: 'Forest Exploration', place: 'Karura Forest', image: 'forest' },
] as const

/**
 * Photos used across the site (Unsplash License). `mountain` is Point Lenana on
 * Mt. Kenya (Bj Pearce), `desert` is now an elephant in Nairobi National Park
 * (Cody McLain) and `diani` is Kongo River Beach, Diani (Ezekiel Kilimo); the
 * rest are generic activity photos. Replace them with your own trip photos.
 */
export const PHOTOS = {
  mountain: 'https://images.unsplash.com/photo-1571636689955-99b9376505cc?auto=format&fit=crop&w=2000&q=80',
  rafting: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=2000&q=80',
  forest: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=80',
  cycling: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=2000&q=80',
  climbing: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=2000&q=80',
  desert: 'https://images.unsplash.com/photo-1594491837233-a5afa79dfa76?auto=format&fit=crop&w=2000&q=80',
  diani: 'https://images.unsplash.com/photo-1667935837291-1dc178866251?auto=format&fit=crop&w=2000&q=80',
  camping: 'https://images.unsplash.com/photo-1520095972714-909e91b038e5?auto=format&fit=crop&w=2000&q=80',
  hiit: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=80',
} as const
