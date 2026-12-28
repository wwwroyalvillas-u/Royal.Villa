export const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.Royal.villas'
export const NAME = 'Royal Villa'
export const PHONE = '+91 99119 67464'
export const TEL = '+919911967464'
export const EMAIL = 'majamitbhati@gmail.com'
export const WA = 'https://wa.me/919911967464?text=' + encodeURIComponent('Hello, I am interested in Royal Villa.')

const N = 'https://res.cloudinary.com/sibfjjpw/image/upload'

// Photo set (also used as dummy images for the project listings)
const P = {
  retreat:   `${N}/v1797585038/Tranquil_Luxury_Golf_Villa_Retreat.webp`,
  lakeside:  `${N}/v1797585039/Tranquil_Lakeside_Golf_Resort.webp`,
  living:    `${N}/v1797585039/Luxury_Living_Room_Overlooking_Golf_Course.webp`,
  patio:     `${N}/v1797585040/Serene_Modern_Patio_by_the_Pool.webp`,
  cart:      `${N}/v1797585039/Golf_Cart_Along_the_Resort_Fairway.webp`,
  fairways:  `${N}/v1797585039/Modern_Golf_Villa_Overlooking_Serene_Fairways.webp`,
  poolside:  `${N}/v1797585039/Luxury_Poolside_Retreat_beside_the_Golf_Course.webp`,
  poolvilla: `${N}/v1797585040/Luxury_Poolside_Villa_Overlooking_Fairways.webp`,
}
export const PHOTOS = P

export const HERO = P.retreat
export const FAQ_IMG = P.cart
export const RETREAT = P.living
export const FOOT = P.lakeside
export const INDIA_GATE = `${N}/v1797665854/Detailed_India_Gate_Monument_Illustration_1.webp`

export const villas = [
  { id: 'regent', name: 'The Regent', size: '770 Sq. Yd.', price: '₹2.61 Cr', value: 26100000, img: P.fairways, img2: P.living,
    text: 'The entry to royal living: a customisable 770 Sq. Yd. villa with its own private garden.' },
  { id: 'marquess', name: 'The Marquess', size: '1,536 Sq. Yd.', price: '₹5.22 Cr', value: 52200000, img: P.poolvilla, img2: P.patio,
    text: 'Double the ground to plan around your family, with generous garden space and real privacy.' },
  { id: 'sovereign', name: 'The Sovereign', size: '2,000 Sq. Yd.', price: '₹6.80 Cr', value: 68000000, img: P.lakeside, img2: P.poolside,
    text: 'A 2,000 Sq. Yd. address for grand entertaining, shaped around the way you live.' },
  { id: 'imperial', name: 'The Imperial', size: 'Up to 5,682 Sq. Yd.', price: 'Price on request', img: P.cart, img2: P.retreat,
    text: 'Our largest holdings, reaching 5,682 Sq. Yd., for those who want an estate of their own.' },
]

export const amenities = [
  ['Golf course', `${N}/v1797583239/Pastel_Sunset_Golf_Estate_with_Villas.webp`],
  ['10,000 Sq. Yd. club house', `${N}/v1797583241/Modern_Luxury_Clubhouse_at_Dusk.webp`],
  ['Proposed 5-star hotel', `${N}/v1797583241/Luxury_Hotel_Entrance_at_Dusk.webp`],
  ['Artificial lake', `${N}/v1797583239/Modern_Villas_Beside_a_Reflective_Canal.webp`],
  ['Private gardens', `${N}/v1797583240/Illuminated_Modern_Mansion_at_Dusk.webp`],
  ['Lush greenery', `${N}/v1797583239/Modern_Suburban_Street_with_Lush_Landscaping.webp`],
  ['Wide roads', `${N}/v1797583240/Blossom-Lined_Boulevard_with_Speed_Bump.webp`],
  ['Maintenance area', `${N}/v1797583240/Landscaped_Maintenance_Area_Shed.webp`],
]

export const distances = [['NH-24, Delhi–Hapur Expressway','Close by'],['Lalkuan, Ghaziabad','7 min'],['Bhojpur Industrial Area','7 min'],['Sector 62, Noida','15 min'],['Ghaziabad Railway Station','15 min'],['Indirapuram','15 min'],['Akshardham Metro Station','25 min'],['Hindon Airport','30 min']]

export const faqs = [
  ['Where is Royal Villa located?', 'On the Delhi–Meerut Expressway (NE-3) in Ghaziabad, Uttar Pradesh.'],
  ['What is the price of a luxury villa in Ghaziabad at Royal Villa?', 'Prices start from ₹2.61 Cr for 770 Sq. Yd., ₹5.22 Cr for 1,536 Sq. Yd. and ₹6.80 Cr for 2,000 Sq. Yd. Please confirm current pricing and availability.'],
  ['What villa sizes are available?', 'From 770 Sq. Yd. up to 5,682 Sq. Yd.'],
  ['How large is the estate?', '450 acres with only 471 villas.'],
  ['Can I customise my villa?', 'Yes. Each villa can be shaped around your requirements.'],
  ['What amenities are planned?', 'A golf course, 10,000 Sq. Yd. club house, artificial lake, private gardens, wide roads, greenery, a proposed 5-star hotel and a maintenance area.'],
]