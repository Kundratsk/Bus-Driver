import { useState } from "react";
import "./App.css";
import { createPlayer } from "./models/player";

function App() {
  const [players, setPlayers] = useState(() => {
    const initialPlayers = [];
    for (let i = 0; i < 1; i++) {
      initialPlayers.push(createPlayer(i));
    }
    return initialPlayers;
  });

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
          className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all duration-200"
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

        <p className="text-lg font-medium text-gray-300 mt-4 tracking-wide">
          Players: <span className="text-emerald-400 font-bold">{players}</span>
        </p>
      </div>
    </div>
  );
}

export default App;
