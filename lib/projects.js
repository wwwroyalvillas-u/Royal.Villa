import { PHOTOS as P, villas, amenities } from './data'

// DUMMY IMAGES: replace the URLs below with your real ones later.
// Local images: put them in public/projects and use '/projects/your-image.webp'.
const A = (i) => amenities[i][1]

const specsFor = (id) => {
  const v = villas.find((x) => x.id === id)
  return [['Plot size', v.size], ['Starting price', v.price], ['Design', 'Customisable']]
}

const LONG = [
  'A customisable villa with its own private garden, planned around the way your family lives. Every room, courtyard and terrace can be shaped to your requirements.',
  'Set inside a 450-acre, low-density estate on the Delhi–Meerut Expressway, with a golf course and club house planned within the grounds. (Placeholder text: replace with the project’s own description.)',
]
const HIGHLIGHTS = [
  'Customisable design',
  'Private garden',
  'Golf course and club house within the estate',
  'On the Delhi–Meerut Expressway',
]

export const listings = [
  { group: 'villa', villa: 'regent', slug: 'regent-garden-residence', tag: 'The Regent', name: 'Garden Residence',
    img: P.fairways, gallery: [P.living, P.patio, P.poolside], specs: specsFor('regent'), long: LONG, highlights: HIGHLIGHTS,
    text: 'A 770 Sq. Yd. villa wrapped around a private garden, made for quiet mornings.' },
  { group: 'villa', villa: 'regent', slug: 'regent-courtyard-residence', tag: 'The Regent', name: 'Courtyard Residence',
    img: P.retreat, gallery: [P.cart, P.living, P.lakeside], specs: specsFor('regent'), long: LONG, highlights: HIGHLIGHTS,
    text: 'An inward-facing layout with a central courtyard and generous living space.' },
  { group: 'villa', villa: 'marquess', slug: 'marquess-fairway-residence', tag: 'The Marquess', name: 'Fairway Residence',
    img: P.poolvilla, gallery: [P.patio, P.poolside, P.fairways], specs: specsFor('marquess'), long: LONG, highlights: HIGHLIGHTS,
    text: 'A 1,536 Sq. Yd. address with long fairway views and room for a pool.' },
  { group: 'villa', villa: 'sovereign', slug: 'sovereign-lakeside-residence', tag: 'The Sovereign', name: 'Lakeside Residence',
    img: P.lakeside, gallery: [P.poolside, P.retreat, P.living], specs: specsFor('sovereign'), long: LONG, highlights: HIGHLIGHTS,
    text: 'A 2,000 Sq. Yd. estate on the water’s edge, shaped for grand entertaining.' },
  { group: 'villa', villa: 'imperial', slug: 'imperial-grand-estate', tag: 'The Imperial', name: 'Grand Estate',
    img: P.cart, gallery: [P.retreat, P.lakeside, P.poolvilla], specs: specsFor('imperial'), long: LONG, highlights: HIGHLIGHTS,
    text: 'Our largest holding, up to 5,682 Sq. Yd., for those who want an estate of their own.' },
]

const OTHER_SPECS = [['Location', 'Delhi NCR'], ['Type', 'Residential'], ['Status', 'Coming soon']]
const OTHER_LONG = [
  'A new address from the Royal Villa family, planned with the same low-density approach and attention to detail.',
  'Full details will be announced soon. (Placeholder text: replace with the project’s own description.)',
]
const OTHER_HIGHLIGHTS = ['Premium location', 'Low-density planning', 'Details coming soon']

export const otherProjects = [
  // The first project in this list is shown as the large featured card.
  { group: 'other', slug: 'antriksh-golf-sector-150', tag: 'Sector 150, Noida', name: 'Antriksh Golf',
    img: P.fairways, gallery: [P.poolside, P.living, P.patio],
    specs: [
      ['Configuration', '6 BHK'], ['Plot size', '220 Sq. Yd.'], ['Price', '₹10–12 Cr'],
      ['Furnished', '₹12 Cr'], ['Raw', '₹10 Cr'], ['Facing', 'Golf facing'],
    ],
    long: [
      'A golf-facing 6 BHK on a 220 Sq. Yd. plot in Sector 150, Noida, arranged as G+1 with a terrace and lobby.',
      'Available furnished at ₹12 Cr or raw at ₹10 Cr.',
    ],
    highlights: ['Golf facing', 'G+1 floors', 'Terrace', 'Lobby', 'Furnished or raw'],
    text: 'A golf-facing 6 BHK with G+1 floors, terrace and lobby. ₹12 Cr furnished, ₹10 Cr raw.' },
  { group: 'other', slug: 'royal-meadows', tag: 'Coming soon', name: 'Royal Meadows', img: A(3), gallery: [A(5), A(0), A(6)],
    specs: OTHER_SPECS, long: OTHER_LONG, highlights: OTHER_HIGHLIGHTS, text: 'Waterside residences with calm, open views.' },
  { group: 'other', slug: 'royal-heights', tag: 'Coming soon', name: 'Royal Heights', img: A(2), gallery: [A(1), A(4), A(5)],
    specs: OTHER_SPECS, long: OTHER_LONG, highlights: OTHER_HIGHLIGHTS, text: 'Elevated apartments with hotel-style services.' },
  { group: 'other', slug: 'royal-enclave', tag: 'Coming soon', name: 'Royal Enclave', img: A(4), gallery: [A(2), A(3), A(6)],
    specs: OTHER_SPECS, long: OTHER_LONG, highlights: OTHER_HIGHLIGHTS, text: 'A gated enclave of private mansions and gardens.' },
]

export const allProjects = [...listings, ...otherProjects]
export const getProject = (slug) => allProjects.find((p) => p.slug === slug)
export const listingsFor = (villaId) => listings.filter((p) => p.villa === villaId)
export const relatedTo = (p) => allProjects.filter((x) => x.group === p.group && x.slug !== p.slug).slice(0, 3)