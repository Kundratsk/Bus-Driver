export function createPyramid(shuffledDeck) {
  const pyramid = [];
  for (let i = 0; i < 5; i++) {
    const row = [];

    for (let j = 0; j <= i; j++) {
      const card = shuffledDeck.pop();
      row.push(card);
    }

    pyramid.push(row);
  }
  return pyramid;
}
