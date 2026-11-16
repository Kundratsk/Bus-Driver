import { createDeck, shuffleDeck } from "./services/Deck.js";
import { Ranks, Suits } from "./models/Card.js";

/*const deck = createDeck(Ranks, Suits);

console.log(deck);
console.log(deck.length);
console.log(deck[0]);
console.log(deck[deck.length - 1]);
*/

const deck = createDeck(Ranks, Suits);

const shuffledDeck = shuffleDeck(deck);

console.log("Algne pakk:", deck);
console.log("Segatud pakk:", shuffledDeck);

console.log("Algse paki suurus:", deck.length);
console.log("Segatud paki suurus:", shuffledDeck.length);

