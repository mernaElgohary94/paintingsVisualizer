// Product catalog. Add one object per rug — everything the site needs (name,
// collection, description, and every size variant) lives here. To add rug
// #2, duplicate an entry, change the slug/text, drop its models in
// assets/models/<slug>/ and its thumbnails in assets/thumbnails/<slug>/, then
// point each size at the right files. No other file needs to change.
export const RUGS = [
  {
    slug: 'sand-rug',
    name: 'Sand Rug',
    collection: 'Turkish Rugs Collection',
    description: 'A warm, textural wool rug with a subtle hand-drawn grid.',
    sizes: [
      {
        id: '150x225',
        label: '150 × 225 cm',
        imperial: "4' 11\" × 7' 5\"",
        glb: './assets/models/sand-rug/rug-150x225.glb',
        usdz: './assets/models/sand-rug/rug-150x225.usdz',
      },
      { id: '200x300', label: '200 × 300 cm', imperial: "6' 7\" × 9' 10\"", glb: './assets/models/sand-rug/rug-200x300.glb', usdz: './assets/models/sand-rug/rug-200x300.usdz' },
      { id: '250x350', label: '250 × 350 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/sand-rug/rug-250x350.glb', usdz: './assets/models/sand-rug/rug-250x350.usdz' },
      { id: '300x400', label: '300 × 400 cm', imperial: "8' 2\" × 11' 6\"", glb: './assets/models/sand-rug/rug-300x400.glb', usdz: './assets/models/sand-rug/rug-300x400.usdz' },
      { id: '300x500', label: '300 × 500 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/sand-rug/rug-300x500.glb', usdz: './assets/models/sand-rug/rug-300x500.usdz'},
    ],
  },

  // Example of a second catalog entry — copy this block for every new rug.
  // Uncomment once assets/models/turkish-grey/ and assets/thumbnails/turkish-grey/
  // actually contain that rug's files.
  {
    slug: 'turkish-grey-rug',
    name: 'Turkish Grey Rug',
    collection: 'Turkish Rugs Collection',
    description: 'A hand-knotted indigo rug with a bold geometric border.',
    sizes: [
      { id: '160x230', label: '160 × 230 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/turkish-grey/rug-160x230.glb', usdz: './assets/models/turkish-grey/rug-160x230.usdz'},
      { id: '200x300', label: '200 × 300 cm', imperial: "6' 7\" × 9' 10\"", glb: './assets/models/turkish-grey/rug-200x300.glb', usdz: './assets/models/turkish-grey/rug-200x300.usdz'},
      { id: '250x350', label: '250 × 350 cm', imperial: "8' 2\" × 11' 6\"", glb: './assets/models/turkish-grey/rug-250x350.glb', usdz: './assets/models/turkish-grey/rug-250x350.usdz'},
      
    ],
  },
  {
    slug: 'turkish-brown-rug',
    name: 'Turkish Brown Rug',
    collection: 'Turkish Rugs Collection',
    description: 'A hand-knotted brown rug with a bold geometric border.',
    sizes: [
      { id: '200x300', label: '200 × 300 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/turkish-brown/rug-200x300.glb', usdz: './assets/models/turkish-brown/rug-200x300.usdz' },
      { id: '230x160', label: '230 × 160 cm', imperial: "7' 7\" × 5' 3\"", glb: './assets/models/turkish-brown/rug-230x160.glb', usdz: './assets/models/turkish-brown/rug-230x160.usdz' },
      { id: '250x350', label: '250 × 350 cm', imperial: "8' 2\" × 11' 6\"", glb: './assets/models/turkish-brown/rug-250x350.glb', usdz: './assets/models/turkish-brown/rug-250x350.usdz' },
      
    ],
  },
  {
    slug: 'turkish-beige-rug',
    name: 'Turkish Beige Rug',
    collection: 'Turkish Rugs Collection',
    description: 'A hand-knotted beige rug with a bold geometric border.',
    sizes: [
      { id: '200x300', label: '200 × 300 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/turkish-beige/rug-200x300.glb', usdz: './assets/models/turkish-beige/rug-200x300.usdz' },
      { id: '230x160', label: '230 × 160 cm', imperial: "7' 7\" × 5' 3\"", glb: './assets/models/turkish-beige/rug-230x160.glb', usdz: './assets/models/turkish-beige/rug-230x160.usdz' },
      { id: '250x350', label: '250 × 350 cm', imperial: "8' 2\" × 11' 6\"", glb: './assets/models/turkish-beige/rug-250x350.glb', usdz: './assets/models/turkish-beige/rug-250x350.usdz' },
      
    ],
  },
  {
    slug: 'turkish-flower-rug',
    name: 'Turkish Flower Rug',
    collection: 'Turkish Rugs Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/turkish-flower/rug-150x80.glb', usdz: './assets/models/turkish-flower/rug-150x80.usdz' },
      { id: '120x180', label: '120 × 180 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/turkish-flower/rug-120x180.glb', usdz: './assets/models/turkish-flower/rug-120x180.usdz' },
      { id: '150x250', label: '150 × 250 cm', imperial: "4' 11\" × 8' 2\"", glb: './assets/models/turkish-flower/rug-150x250.glb', usdz: './assets/models/turkish-flower/rug-150x250.usdz' },
      { id: '200x300', label: '200 × 300 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/turkish-flower/rug-200x300.glb', usdz: './assets/models/turkish-flower/rug-200x300.usdz' },
      { id: '250x350', label: '250 × 350 cm', imperial: "8' 2\" × 11' 6\"", glb: './assets/models/turkish-flower/rug-250x350.glb', usdz: './assets/models/turkish-flower/rug-250x350.usdz' },
      { id: '300x400', label: '300 × 400 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/turkish-flower/rug-300x400.glb', usdz: './assets/models/turkish-flower/rug-300x400.usdz' },
      { id: '300x500', label: '300 × 500 cm', imperial: "9' 10\" × 16' 5\"", glb: './assets/models/turkish-flower/rug-300x500.glb', usdz: './assets/models/turkish-flower/rug-300x500.usdz' },
      
      
    ],
  },
  {
    slug: 'beige-orange-rug',
    name: 'Beige Orange Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/beige-orange/rug-150x80.glb', usdz: './assets/models/beige-orange/rug-150x80.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/beige-orange/rug-160x230.glb', usdz: './assets/models/beige-orange/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/beige-orange/rug-200x290.glb', usdz: './assets/models/beige-orange/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/beige-orange/rug-240x340.glb', usdz: './assets/models/beige-orange/rug-240x340.usdz' },
    ],
  },

  {
    slug: 'grey-white-rug',
    name: 'Grey White Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/grey-white/rug-150x80.glb', usdz: './assets/models/grey-white/rug-150x80.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/grey-white/rug-160x230.glb', usdz: './assets/models/grey-white/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/grey-white/rug-200x290.glb', usdz: './assets/models/grey-white/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/grey-white/rug-240x340.glb', usdz: './assets/models/grey-white/rug-240x340.usdz' },
    ],
  },

   {
    slug: 'beige-white-rug',
    name: 'Beige White Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/beige-white/rug-150x80.glb', usdz: './assets/models/beige-white/rug-150x80.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/beige-white/rug-160x230.glb', usdz: './assets/models/beige-white/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/beige-white/rug-200x290.glb', usdz: './assets/models/beige-white/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/beige-white/rug-240x340.glb', usdz: './assets/models/beige-white/rug-240x340.usdz' },
      { id: '300x400', label: '300 × 400 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/beige-white/rug-300x400.glb', usdz: './assets/models/beige-white/rug-300x400.usdz' },
      { id: '400x500', label: '400 × 500 cm', imperial: "13' 1\" × 16' 5\"", glb: './assets/models/beige-white/rug-400x500.glb', usdz: './assets/models/beige-white/rug-400x500.usdz' },
    ],
  },

  {
    slug: 'rug4-rug',
    name: 'Rug 4 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug4/rug-150x80.glb', usdz: './assets/models/rug4/rug-150x80.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug4/rug-160x230.glb', usdz: './assets/models/rug4/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug4/rug-200x290.glb', usdz: './assets/models/rug4/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug4/rug-240x340.glb', usdz: './assets/models/rug4/rug-240x340.usdz' },
    ],
  },
  {
    slug: 'rug5-rug',
    name: 'Rug 5 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug5/rug-150x80.glb', usdz: './assets/models/rug5/rug-150x80.usdz' },
      { id: '120x180', label: '120 × 180 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug5/rug-120x180.glb', usdz: './assets/models/rug5/rug-120x180.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug5/rug-160x230.glb', usdz: './assets/models/rug5/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug5/rug-200x290.glb', usdz: './assets/models/rug5/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug5/rug-240x340.glb', usdz: './assets/models/rug5/rug-240x340.usdz' },
    ],
  },
  {
    slug: 'rug6-rug',
    name: 'Rug 6 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug6/rug-150x80.glb', usdz: './assets/models/rug6/rug-150x80.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug6/rug-160x230.glb', usdz: './assets/models/rug6/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug6/rug-200x290.glb', usdz: './assets/models/rug6/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug6/rug-240x340.glb', usdz: './assets/models/rug6/rug-240x340.usdz' },
    ],
  },
  {
    slug: 'rug7-rug',
    name: 'Rug 7 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug7/rug-150x80.glb', usdz: './assets/models/rug7/rug-150x80.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug7/rug-160x230.glb', usdz: './assets/models/rug7/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug7/rug-200x290.glb', usdz: './assets/models/rug7/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug7/rug-240x340.glb', usdz: './assets/models/rug7/rug-240x340.usdz' },
    ],
  },
   {
    slug: 'rug8-rug',
    name: 'Rug 8 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug8/rug-150x80.glb', usdz: './assets/models/rug8/rug-150x80.usdz' },
      { id: '120x180', label: '120 × 180 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug8/rug-120x180.glb', usdz: './assets/models/rug8/rug-120x180.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug8/rug-160x230.glb', usdz: './assets/models/rug8/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug8/rug-200x290.glb', usdz: './assets/models/rug8/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug8/rug-240x340.glb', usdz: './assets/models/rug8/rug-240x340.usdz' },
    ],
  },
  {
    slug: 'rug9-rug',
    name: 'Rug 9 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug9/rug-150x80.glb', usdz: './assets/models/rug9/rug-150x80.usdz' },
      { id: '120x180', label: '120 × 180 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug9/rug-120x180.glb', usdz: './assets/models/rug9/rug-120x180.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug9/rug-160x230.glb', usdz: './assets/models/rug9/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug9/rug-200x290.glb', usdz: './assets/models/rug9/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug9/rug-240x340.glb', usdz: './assets/models/rug9/rug-240x340.usdz' },
    ],
  },
  {
    slug: 'rug10-rug',
    name: 'Rug 10 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/rug10/rug-150x80.glb', usdz: './assets/models/rug10/rug-150x80.usdz' },
      { id: '120x180', label: '120 × 180 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug10/rug-120x180.glb', usdz: './assets/models/rug10/rug-120x180.usdz' },
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug10/rug-160x230.glb', usdz: './assets/models/rug10/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug10/rug-200x290.glb', usdz: './assets/models/rug10/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug10/rug-240x340.glb', usdz: './assets/models/rug10/rug-240x340.usdz' },
      { id: '300x400', label: '300 × 400 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/rug10/rug-300x400.glb', usdz: './assets/models/rug10/rug-300x400.usdz' },
    ],
  },
   {
    slug: 'rug11-rug',
    name: 'Rug 11 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug11/rug-160x230.glb', usdz: './assets/models/rug11/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug11/rug-200x290.glb', usdz: './assets/models/rug11/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug11/rug-240x340.glb', usdz: './assets/models/rug11/rug-240x340.usdz' },
      { id: '300x400', label: '300 × 400 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/rug11/rug-300x400.glb', usdz: './assets/models/rug11/rug-300x400.usdz' },
    ],
  },
  {
    slug: 'rug12-rug',
    name: 'Rug 12 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug12/rug-160x230.glb', usdz: './assets/models/rug12/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug12/rug-200x290.glb', usdz: './assets/models/rug12/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug12/rug-240x340.glb', usdz: './assets/models/rug12/rug-240x340.usdz' },
      { id: '400x500', label: '400 × 500 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/rug12/rug-400x500.glb', usdz: './assets/models/rug12/rug-400x500.usdz' },
    ],
  },

   {
    slug: 'rug13-rug',
    name: 'Rug 13 Rug',
    collection: 'New Collection',
    description: 'A hand-knotted flower rug with a bold geometric border.',
    sizes: [
      { id: '160x230', label: '160 × 230 cm', imperial: "3' 11\" × 5' 11\"", glb: './assets/models/rug13/rug-160x230.glb', usdz: './assets/models/rug13/rug-160x230.usdz' },
      { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/rug13/rug-200x290.glb', usdz: './assets/models/rug13/rug-200x290.usdz' },
      { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/rug13/rug-240x340.glb', usdz: './assets/models/rug13/rug-240x340.usdz' },
      { id: '300x400', label: '300 × 400 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/rug13/rug-300x400.glb', usdz: './assets/models/rug13/rug-300x400.usdz' },
      { id: '400x500', label: '400 × 500 cm', imperial: "9' 10\" × 13' 1\"", glb: './assets/models/rug13/rug-400x500.glb', usdz: './assets/models/rug13/rug-400x500.usdz' },
    ],
  },
  // Test product only: demonstrates optional color choices without changing
  // any of the catalog entries above. It reuses the existing colorway assets.
  {
    slug: 'colorway-test-rug',
    name: 'Colorway Test Rug',
    collection: 'Test Collection',
    description: 'Test the color selector before grouping any live rug products.',
    colors: [
      {
        id: 'beige-orange',
        label: 'Beige & Orange',
        swatch: 'linear-gradient(135deg, #d9bd96 0 50%, #bd673d 50% 100%)',
        sizes: [
          { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/beige-orange/rug-150x80.glb', usdz: './assets/models/beige-orange/rug-150x80.usdz' },
          { id: '160x230', label: '160 × 230 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/beige-orange/rug-160x230.glb', usdz: './assets/models/beige-orange/rug-160x230.usdz' },
          { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/beige-orange/rug-200x290.glb', usdz: './assets/models/beige-orange/rug-200x290.usdz' },
          { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/beige-orange/rug-240x340.glb', usdz: './assets/models/beige-orange/rug-240x340.usdz' },
        ],
      },
      {
        id: 'grey-white',
        label: 'Grey & White',
        swatch: 'linear-gradient(135deg, #77736f 0 50%, #f5f1ea 50% 100%)',
        sizes: [
          { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/grey-white/rug-150x80.glb', usdz: './assets/models/grey-white/rug-150x80.usdz' },
          { id: '160x230', label: '160 × 230 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/grey-white/rug-160x230.glb', usdz: './assets/models/grey-white/rug-160x230.usdz' },
          { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/grey-white/rug-200x290.glb', usdz: './assets/models/grey-white/rug-200x290.usdz' },
          { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/grey-white/rug-240x340.glb', usdz: './assets/models/grey-white/rug-240x340.usdz' },
        ],
      },
      {
        id: 'beige-white',
        label: 'Beige & White',
        swatch: 'linear-gradient(135deg, #d8c4a5 0 50%, #f8f4ec 50% 100%)',
        sizes: [
          { id: '150x80', label: '150 × 80 cm', imperial: "4' 11\" × 2' 7\"", glb: './assets/models/beige-white/rug-150x80.glb', usdz: './assets/models/beige-white/rug-150x80.usdz' },
          { id: '160x230', label: '160 × 230 cm', imperial: "5' 3\" × 7' 7\"", glb: './assets/models/beige-white/rug-160x230.glb', usdz: './assets/models/beige-white/rug-160x230.usdz' },
          { id: '200x290', label: '200 × 290 cm', imperial: "6' 7\" × 9' 6\"", glb: './assets/models/beige-white/rug-200x290.glb', usdz: './assets/models/beige-white/rug-200x290.usdz' },
          { id: '240x340', label: '240 × 340 cm', imperial: "7' 10\" × 11' 2\"", glb: './assets/models/beige-white/rug-240x340.glb', usdz: './assets/models/beige-white/rug-240x340.usdz' },
        ],
      },
    ],
  },

];

export function findRug(slug) {
  return RUGS.find((rug) => rug.slug === slug) || RUGS[0];
}

// Pulls the rug slug out of either a pretty path (/rugs/<slug> or
// /rugs/<slug>/ar) or a ?rug=<slug> query param, so both URL styles work.
export function slugFromLocation(location) {
  const pathMatch = location.pathname.match(/\/rugs\/([^/]+)/);
  if (pathMatch) return pathMatch[1];
  return new URLSearchParams(location.search).get('rug');
}
