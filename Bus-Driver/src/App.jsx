import { useState } from "react";
import "./App.css";
import { createPlayer } from "./models/player";
import GameBoard from "./components/Game/gameBoard";
import { createDeck, shuffleDeck } from "./services/Deck";
import { Ranks, Suits } from "./models/Card";
import { createPyramid, dealCards } from "./services/GameService";

function App() {
  // Mängijate nimekiri koos nimede, kaartide ja mänguandmetega.
  const [players, setPlayers] = useState(() => {
    const initialPlayers = [];
    for (let i = 0; i < 1; i++) {
      initialPlayers.push(createPlayer(i));
    }
    return initialPlayers;
  });
  // Määrab, kas kuvada mängijate seadistamise menüüd või mänguvälja.
  const [gameStarted, setGameStarted] = useState(false);

  // pyramid - mängu kaardipüramiid, mis sisaldab 5 rida ja kokku 15 kaarti.
  // setPyramid - uuendab püramiidi olekut ja käivitab kasutajaliidese uuendamise.
  // Algväärtus on tühi massiiv, sest mäng pole veel alanud.
  const [pyramid, setPyramid] = useState([]);

  // activeRow - jälgib, milline püramiidi rida on aktiivne ja millised kaardid on avatud.
  const [activeRow, setActiveRow] = useState(4);

  // selectedCard - hoiab meeles, milline kaart on kasutaja poolt valitud, et hiljem teha toiminguid selle kaardiga.
  const [selectedCard, setSelectedCard] = useState(null);

  function updatePlayerName(id, name) {
    setPlayers(
      players.map((player) => {
        if (player.id === id) {
          return { ...player, name: name };
        }

        return player;
      }),
    );
  }

  function startGame(players) {
    for (const player of players) {
        if (player.name.trim() === "") {
            alert("Please enter a name for all players.");
            return;
        }
    }

    const resetPlayers = players.map((player) => {
        return { ...player, hand: [] };
    });

    const deck = createDeck(Ranks, Suits);
    const shuffledDeck = shuffleDeck(deck);
    const Newpyramid = createPyramid(shuffledDeck);

    dealCards(shuffledDeck, resetPlayers);

    setPlayers(resetPlayers);
    setPyramid(Newpyramid);
    setSelectedCard(null);
    setActiveRow(Newpyramid.length - 1);
    setGameStarted(true);

    console.log("Game started");
}

  function addPlayer() {
    if (players.length < 8) {
      setPlayers([...players, createPlayer(players.length)]);
    } else {
      alert("Maximum number of players reached.");
    }
  }

  function removePlayer() {
    if (players.length > 1) {
      setPlayers(players.slice(0, -1));
    } else {
      alert("Minimum number of players reached.");
    }
  }
  function revealCard(cardIndex, rowIndex) {
    if (rowIndex !== activeRow || pyramid[rowIndex][cardIndex].isRevealed) {
      return;
  }

    const updatedPyramid = pyramid.map((row, r) => {
      return row.map((card, c) => {
        if (r === rowIndex && c === cardIndex) {
          const revealedCard = {
            ...card,
            isRevealed: true,
          };
          return revealedCard;
        }
        return card;
      });
    });
    const updatedRow = updatedPyramid[activeRow];

    if (updatedRow.every((card) => card.isRevealed === true)) {
      setActiveRow(activeRow - 1);
    }
    setSelectedCard(updatedPyramid[rowIndex][cardIndex]);
    setPyramid(updatedPyramid);
  }

  function playCard(playerIndex, cardIndex) {
    if (selectedCard === null) {
      alert("Please select a card from the pyramid first.");
      return;
    }
    const playedCard = players[playerIndex].hand[cardIndex];

    if (playedCard.rank === selectedCard.rank) {
      const updatedHand = players[playerIndex].hand.filter(card => card !== playedCard);
      const updatedPlayers = players.map((player, index) => {
        if (index === playerIndex) {
          return { ...player, hand: updatedHand };
        }
        return player;
      });
      setPlayers(updatedPlayers);
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center ">
      {gameStarted ? (
        <GameBoard
          pyramid={pyramid}
          revealCard={revealCard}
          onBack={() => setGameStarted(false)}
          players={players}
          playCard={playCard}
          selectedCard={selectedCard}
        />
      ) : (
        <div className="mb-4  w-96 bg-base-100 shadow-xl items-center justify-center p-6 space-y-4 rounded-lg min-h-screen  ">
          <h1 className="text-4xl font-bold text-green-600">Bus Driver</h1>

          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
            onClick={() => {
              addPlayer();
            }}
          >
            Add Player
          </button>

          <button
            className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
            onClick={() => {
              removePlayer();
            }}
          >
            Remove Player
          </button>

          <div>
            <h2>
              <strong>Players</strong>:
            </h2>

            {players.map((player) => (
              <input
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addPlayer();
                  }
                }}
                autoFocus={player.id === players.length - 1}
                key={player.id}
                type="text"
                placeholder="Enter player name"
                className="border rounded-lg p-2 w-full mt-2"
                value={player.name}
                onChange={(e) => updatePlayerName(player.id, e.target.value)}
              />
            ))}

            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
              onClick={() => {
                startGame(players);
              }}
            >
              Start Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
