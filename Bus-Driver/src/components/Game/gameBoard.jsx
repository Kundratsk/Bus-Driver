function GameBoard({ pyramid, onBack, revealCard, players, playCard, selectedCard }) {
  return (
    <div className="w-full flex flex-col items-center p-6">
      <div className="w-full flex justify-start">
        <nav>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Tagasi avalehele
          </button>
        </nav>
      </div>
      {pyramid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center mb-2 ">
          {row.map((card, cardIndex) => (
            <div
              key={cardIndex}
              className={`w-16 h-24 bg-sky-700 border rounded-lg flex items-center justify-center mx-1 relative transition-all duration-300 ${
                card === selectedCard
                    ? "scale-125 -translate-y-2 z-10 shadow-xl"
                    : selectedCard
                        ? "opacity-50"
                        : ""
            }`}
              onClick={() => revealCard(cardIndex, rowIndex)}
            >
              <span
                className={`text-xl font-bold ${
                  card.isRevealed
                    ? card.suit.color === "red"
                      ? "text-red-500"
                      : "text-black"
                    : "text-black "
                }`}
              >
                {card.isRevealed ? card.rank + card.suit.symbol : "?"}
              </span>
            </div>
          ))}
        </div>
      ))}
      <div className="flex flex-col items-center mb-4">
        {players.map((player, index) => (
          <div key={index} className="flex flex-wrap justify-center gap-2">
            <strong>{player.name}</strong>
            <div className="flex flex-row flex-wrap gap-2">
              {player.hand.map((card, cardIndex) => (
                <span
                  key={cardIndex}
                  className="w-16 h-24 bg-white border rounded-lg flex items-center justify-center text-black"
                  onClick={() => playCard(index, cardIndex)}
                >
                  {card.rank + card.suit.symbol}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GameBoard;
