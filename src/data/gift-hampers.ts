// The one place gift contents live. giftHampers are the year-round sets; christmasGifts are the
// rose gifts that replace them while the Christmas season is on (see festive-seasons.ts). Pages and
// /llms.txt read whichever is current through currentGifts().
//
// No prices, by the owner's decision (Nov 2026): the sets are quoted on WhatsApp. Do not add a
// price field back without the owner asking. content/blog/gifting-handmade-soap.mdx describes the
// sets by hand and must follow any change here.
//
// Copy rules from CLAUDE.md apply: no em-dashes, no superlatives, no urgency, no therapeutic claims.

export type GiftHamper = {
  id: string
  name: string
  summary: string
  contents: string[]
  note?: string
  image: { src: string; alt: string; position?: string }
}

export const giftHampers: GiftHamper[] = [
  {
    id: 'jute-bag',
    name: 'The jute bag set',
    summary: 'A reusable jute bag with three mini soaps.',
    contents: ['A reusable jute drawstring bag', 'Three mini handmade soaps'],
    note: 'Comes with a kraft card, with space for a handwritten note.',
    image: { src: '/images/gifting/jute-bag-card.webp', alt: 'A jute drawstring bag with a kraft card, a wrapped soap and two mini soaps', position: '50% 55%' },
  },
  {
    id: 'discovery-box',
    name: 'The discovery box',
    summary: 'Four 50g soaps in one box.',
    contents: ['Four assorted 50g handmade soaps', 'Packed together in one box'],
    image: { src: '/products/soap-squares-light-box.webp', alt: 'Four 50g handmade soaps in a kraft gift box printed with the Healing Soil logo, with neem leaves and marigold petals around it', position: '50% 55%' },
  },
  {
    id: 'full-set',
    name: 'The full set',
    summary: 'Two soaps, an avocado body butter and a kokum lip balm.',
    contents: ['One 100g handmade soap', 'One 50g handmade soap', 'An avocado body butter', 'A kokum lip balm'],
    image: { src: '/images/gifting/floral-bag-set.webp', alt: 'A printed jute bag beside a honey oats soap, a green soap, an avocado body butter and a kokum lip balm', position: '50% 72%' },
  },
]

// Card and box band artwork is made on the SoapLedger labels page.
export const christmasGifts: GiftHamper[] = [
  {
    id: 'rose-bauble',
    name: 'The rose bauble',
    summary: 'A rose-shaped soap tied to a Christmas card, to hang on the tree.',
    contents: ['One rose-shaped handmade soap', 'A kraft Merry Christmas card, with the soap tied on', 'A loop for hanging'],
    note: 'The card reads “a little rose for your tree”.',
    image: { src: '/images/gifting/christmas-rose-bauble.webp', alt: 'A red rose-shaped soap tied with green cord to a kraft card that reads Merry Christmas, a little rose for your tree' },
  },
  {
    id: 'rose-box',
    name: 'The two-rose box',
    summary: 'Two rose-shaped soaps in a kraft box with a Christmas band.',
    contents: ['Two rose-shaped handmade soaps', 'A kraft box with paper cushioning', 'A Merry Christmas band around the box'],
    image: { src: '/images/gifting/christmas-rose-box.webp', alt: 'Two red rose-shaped soaps on paper cushioning in an open kraft box printed with the Healing Soil logo', position: '50% 60%' },
  },
]
