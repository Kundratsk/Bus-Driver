function GameBoard({ pyramid }) {
  return (
    <div>
      {pyramid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center mb-2">
          {row.map((card, cardIndex) => (
            <div
              key={cardIndex}
              className="w-16 h-24 bg-white border rounded-lg flex items-center justify-center mx-1"
            >
              <span
                className={`text-xl font-bold ${
                  card.isRevealed
                    ? card.suit.color === "red"
                      ? "text-red-500"
                      : "text-black"
                    : "text-gray-400"
                }`}
              >
                {card.isRevealed ? card.rank + card.suit.symbol : "?"}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default GameBoard;
