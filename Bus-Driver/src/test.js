import { createDeck, shuffledDeck } from "./services/Deck.js";
import { Ranks, Suits } from "./models/Card.js";
import { createPyramid, dealCards } from "./services/GameService.js";

const deck = createDeck(Ranks, Suits);
const shuffled = shuffledDeck(deck);
const pyramid = createPyramid(shuffled);

const players = [
    { name: "Player 1", hand: [] },
    { name: "Player 2", hand: [] },
    { name: "Player 3", hand: [] },
    { name: "Player 4", hand: [] },
];

console.log("Püramiidi ridade arv:", pyramid.length);
console.log("Kaarte enne jagamist:", shuffled.length);

dealCards(shuffled, players);

for (const player of players) {
    console.log(player.name, player.hand.length);
}

console.log("Pakis alles:", shuffled.length);