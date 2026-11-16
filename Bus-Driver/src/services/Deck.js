

export const createDeck = (Ranks, Suits) =>  {
    let deck = [];
    for (const suit of Suits) {
        for (const rank of Ranks) {
            deck.push({suit: suit, rank: rank});
        }
    }
    return deck
};

export const shuffleDeck = (deck) => {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export const dealCards = (hand) => {
    
}