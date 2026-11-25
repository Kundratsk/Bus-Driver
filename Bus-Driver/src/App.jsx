import { useState } from "react";
import "./App.css";
import { createPlayer } from "./models/player";
import GameBoard from "./components/Game/gameBoard";

function App() {
  const [players, setPlayers] = useState(() => {
    const initialPlayers = [];
    for (let i = 0; i < 1; i++) {
      initialPlayers.push(createPlayer(i));
    }
    return initialPlayers;
  });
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

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center">
      <div className="mb-4  w-96 bg-base-100 shadow-xl items-center justify-center p-6 space-y-4 rounded-lg min-h-screen  ">
        <h1 className="text-4xl font-bold text-green-600">Bus Driver</h1>
        <button
          className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all duration-200"
          onClick={() => {
            if (players.length < 8) {
              setPlayers([...players, createPlayer(players.length)]);
            } else {
              alert("Maximum number of players reached.");
            }
          }}
        >
          Add Player
        </button>
        <button
          className=" ml-4 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all duration-200"
          onClick={() => {
            if (players.length > 1) {
              setPlayers(players.slice(0, -1));
            } else {
              alert("Minimum number of players reached.");
            }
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
              key={player.id}
              type="text"
              placeholder="Enter player name"
              className="border rounded-lg p-2 w-full mt-2"
              value={player.name}
              onChange={(e) => updatePlayerName(player.id, e.target.value)}
            />
          ))}

          <button
            className="mt-4 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all duration-200"
            onClick={() => {
              // Logic for starting the game
            }}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
