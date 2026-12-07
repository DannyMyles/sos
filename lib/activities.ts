/** Outdoor activities that can be arranged for a group (Activities page and the no-events fallback). */
import { PHOTOS } from './site'

export const ACTIVITIES = [
  {
    title: 'Guided Nature Walks',
    category: 'Leisure',
    description: 'Gentle walks with naturalist guides exploring local flora and fauna.',
    duration: '2-3 hours',
    groupSize: 'Small groups',
    image: PHOTOS.forest,
  },
  {
    title: 'Rock Climbing',
    category: 'Adventure',
    description: 'Beginner to advanced climbing on natural rock formations.',
    duration: 'Half/Full day',
    groupSize: '4-8 people',
    image: PHOTOS.climbing,
  },
  {
    title: 'Wildlife Photography',
    category: 'Educational',
    description: 'Learn photography while observing wildlife in natural habitats.',
    duration: '3-4 hours',
    groupSize: '4-8 people',
    image: PHOTOS.desert,
  },
  {
    title: 'Survival Skills',
    category: 'Educational',
    description: 'Learn essential wilderness survival techniques.',
    duration: 'Full day',
    groupSize: '6-12 people',
    image: PHOTOS.camping,
  },
]
