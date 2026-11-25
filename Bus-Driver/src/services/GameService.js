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

export function dealCards(shuffledDeck, players) {
  while (shuffledDeck.length > 0) {
    for (const player of players) {
      if (shuffledDeck.length === 0) {
        break;
      }
      const card = shuffledDeck.pop();
      player.hand.push(card);
    }
  }
}
