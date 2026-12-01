function GameBoard({ pyramid, onBack, revealCard }) {
  return (
    <div className="w-full flex flex-col items-center p-6">
      <div className="w-full flex justify-start">
        <nav>
          <button onClick={onBack}
          className='px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700'>
            Tagasi avalehele
          </button>
        </nav>
      </div>
      {pyramid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center mb-2 ">
          {row.map((card, cardIndex) => (
            <div
              key={cardIndex}
              className="w-16 h-24 bg-sky-700 border rounded-lg flex items-center justify-center mx-1 "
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
      
    </div>
  );
}

export default GameBoard;
