// Prices are in Armenian drams. Names and descriptions live in src/i18n.
// `layers` describes a drink from bottom to top, as shares of the cup.
export const categories = ['all', 'coffee', 'cold', 'bakery']

export const menu = [
  { id: 'espresso', category: 'coffee', price: 900, vessel: 'cup', layers: [['espresso', 0.4]] },
  { id: 'cappuccino', category: 'coffee', price: 1500, vessel: 'cup', layers: [['espresso', 0.3], ['milk', 0.32], ['foam', 0.38]] },
  { id: 'flatWhite', category: 'coffee', price: 1600, vessel: 'cup', layers: [['espresso', 0.42], ['milk', 0.44], ['foam', 0.1]] },
  { id: 'jazzve', category: 'coffee', price: 1000, vessel: 'jazzve', layers: [['espresso', 0.72], ['crema', 0.16]] },
  { id: 'coldBrew', category: 'cold', price: 1700, vessel: 'glass', layers: [['espresso', 0.82]] },
  { id: 'icedLatte', category: 'cold', price: 1800, vessel: 'glass', layers: [['milk', 0.55], ['espresso', 0.3]] },
  { id: 'apricotTonic', category: 'cold', price: 2100, vessel: 'glass', layers: [['apricot', 0.26], ['tonic', 0.36], ['espresso', 0.24]] },
  { id: 'gata', category: 'bakery', price: 1200, vessel: 'gata' },
  { id: 'croissant', category: 'bakery', price: 1400, vessel: 'croissant' },
  { id: 'apricotTart', category: 'bakery', price: 1700, vessel: 'tart' },
]

export const formatPrice = (amount) =>
  `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0֏`
