// Lightweight visual stand-ins for physical picture cards.
// Falls back to the first letter of the word if no emoji is mapped.
export const WORD_PICTURES = {
  mop: '🧹', mat: '🟫', mad: '😠', map: '🗺️', men: '🧑‍🤝‍🧑',
  dog: '🐕', dig: '⛏️', dad: '👨', dot: '🔴', den: '🕳️',
  marama: '🌙', manu: '🐦', moe: '😴',
  me: '🧍', mops: '🧹', day: '☀️', dots: '🔴',
  mud: '🟤', mist: '🌫️', moon: '🌕', drop: '💧', mash: '🥔', dream: '💭',
  desk: '🪑', drink: '🥤', drip: '💧', dress: '👗',
  cat: '🐱', cow: '🐄', pig: '🐖', sheep: '🐑', horse: '🐴', goat: '🐐', hen: '🐔', duck: '🦆',
  mum: '👩',
};

export function pictureFor(word) {
  return WORD_PICTURES[word.toLowerCase()] || word[0].toUpperCase();
}
