/** Weekly outdoor fitness classes (Aerobics page and the no-events fallback). */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

export const CLASSES = [
  { title: 'Outdoor HIIT', description: 'High-intensity interval training in nature.', schedule: 'Mon, Wed, Fri | 6:00 AM', level: 'All Levels', duration: '45 min', image: u('photo-1571019613454-1cb2f99b2d8b') },
  { title: 'Trail Running', description: 'Cardio endurance through scenic trails.', schedule: 'Tue, Thu, Sat | 7:00 AM', level: 'Intermediate', duration: '60 min', image: u('photo-1476480862126-209bfaa8edc8') },
  { title: 'Park Yoga Flow', description: 'Vinyasa yoga in natural surroundings.', schedule: 'Daily | 8:00 AM', level: 'Beginner', duration: '60 min', image: u('photo-1544367567-0f2fcb009e0b') },
  { title: 'Outdoor Bootcamp', description: 'Full-body strength and conditioning.', schedule: 'Mon-Fri | 5:30 PM', level: 'Advanced', duration: '50 min', image: u('photo-1517836357463-d25dfeac3438') },
  { title: 'Sunrise Stretch', description: 'Morning mobility and flexibility.', schedule: 'Daily | 6:30 AM', level: 'All Levels', duration: '30 min', image: u('photo-1522898467493-49726bf28798') },
  { title: 'Adventure Circuits', description: 'Functional fitness with natural elements.', schedule: 'Weekends | 9:00 AM', level: 'Intermediate', duration: '75 min', image: u('photo-1599058917765-a780eda07a3e') },
]

/** "Mon, Wed, Fri | 6:00 AM" → { days, time } */
export function splitSchedule(schedule: string) {
  const [days, time] = schedule.split('|').map((x) => x.trim())
  return { days, time }
}
