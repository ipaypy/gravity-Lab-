// Edit all site content here.
import group1 from '../img/group class/movement_progression.jpg'
import group2 from '../img/group class/strenght_fundamental.jpg'
import group3 from '../img/group class/guide_technique.jpg'
import group4 from '../img/group class/IMG_4775.jpg'
import group5 from '../img/group class/body_control.jpg'
import group6 from '../img/group class/IMG_4866.jpg'

export const site = {
  whatsapp: '6285800721188', // TODO: replace with the real number (country code + digits, no "+")
  instagram: 'https://instagram.com/gravitylab.id', // TODO: replace with the real handle
  tagline: 'TRAIN THE BODY. MASTER THE WEIGHT.',
}
export const wa = (msg = 'Hi Gravity Lab, I would like to book a class.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`

// Nav links must match real section IDs on the page (R-24).
export const nav = [
  ['About', 'about'],
  ['Programs', 'programs'],
  ['Gallery', 'gallery'],
  ['Schedule', 'schedule'],
  ['Pricing', 'pricing'],
  ['Location', 'location'],
  ['FAQ', 'faq'],
  ['Contact', 'contact'],
]

export const groupClassGallery = [
  { src: group1, alt: 'Group Class coaching and movement progression at Gravity Lab Bogor', label: 'Movement Progression' },
  { src: group2, alt: 'Calisthenics strength fundamentals training session', label: 'Strength Fundamentals' },
  { src: group3, alt: 'Structured coaching and technique correction in group class', label: 'Guided Technique' },
  { src: group4, alt: 'Athletes training together in supportive community environment', label: 'Supportive Community' },
  { src: group5, alt: 'Bodyweight control and core stability training', label: 'Body Control' },
  { src: group6, alt: 'End of session calisthenics workout and community progression', label: 'Discipline in Motion' },
]

export const programs = [
  {
    name: 'Group Class',
    text: 'Train together in a structured and supportive environment. Beginner-friendly sessions with guided movement progressions, strength development, and community-based training.',
  },
  {
    name: 'Private Coaching',
    text: 'Personalized coaching based on your individual goals and current ability. Individual approach, technique correction, and goal-oriented programming.',
  },
]

export const skills = ['Pull-Up', 'Muscle-Up', 'Handstand', 'L-Sit', 'Front Lever', 'Planche']

export const schedule = {
  days: 'Monday to Sunday',
  duration: '60 minutes',
  // Every day runs the same two sessions.
  rows: [
    { day: 'Monday', morning: '07:00–08:00', evening: '19:00–20:00' },
    { day: 'Tuesday', morning: '07:00–08:00', evening: '19:00–20:00' },
    { day: 'Wednesday', morning: '07:00–08:00', evening: '19:00–20:00' },
    { day: 'Thursday', morning: '07:00–08:00', evening: '19:00–20:00' },
    { day: 'Friday', morning: '07:00–08:00', evening: '19:00–20:00' },
    { day: 'Saturday', morning: '07:00–08:00', evening: '19:00–20:00' },
    { day: 'Sunday', morning: '07:00–08:00', evening: '19:00–20:00' },
  ],
}

export const pricing = [
  {
    name: 'Group Class',
    items: [
      ['Trial session', 100000],
      ['Regular session', 150000],
    ],
    cta: 'Book a group class',
  },
  {
    name: 'Private Coaching',
    items: [
      ['Per session', 250000],
    ],
    bundles: [
      { label: '8 sessions', price: 1800000, saving: '10% off' },
      { label: '12 sessions', price: 2400000, saving: '20% off' },
    ],
    cta: 'Book private coaching',
  },
]
// Format as Rp with dot-thousand separator per Design.md spec.
export const idr = (n) => 'Rp' + new Intl.NumberFormat('id-ID').format(n)

export const faqs = [
  ['Do I need prior experience?', 'No prior experience needed. We start from the fundamentals and progress at your pace.'],
  ['Is the class suitable for beginners?', 'Yes. Every session is structured so beginners can follow and improve from their first class.'],
  ['What should I bring?', 'Comfortable training clothes, a water bottle, and a towel.'],
  ['How long is each session?', 'Each session runs for 60 minutes.'],
  ['How do I join a class?', 'Message us on WhatsApp with your preferred day and time. We confirm your spot right away.'],
]
