# Bus Driver

Bus Driver is an interactive browser-based card game built with React, JavaScript and Tailwind CSS.

The project is inspired by the traditional Bus Driver card game and is being developed as a personal learning project to improve my frontend development, problem-solving and game logic skills.

## Features

- Support for 1–8 players
- Custom player names
- Player name validation
- Automatic card deck generation
- Card shuffling using the Fisher–Yates algorithm
- Automatic card distribution
- Five-row pyramid containing 15 cards
- Interactive card revealing
- Automatic progression between pyramid rows
- Card matching based on rank
- Dynamic player hands
- Return to the main menu

## Technologies Used

- React
- JavaScript
- Tailwind CSS
- HTML and CSS
- Vite
- Git and GitHub

## How to Play

1. Add players and enter their names.
2. Start the game.
3. The deck is shuffled and a card pyramid is created.
4. The remaining cards are distributed among the players.
5. Reveal pyramid cards starting from the bottom row.
6. Players can play cards that match the rank of the selected pyramid card.
7. Once all cards in a row have been revealed, the next row becomes active.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Kundratsk/Bus-Driver.git
```

Navigate to the application folder:

```bash
cd Bus-Driver/Bus-Driver
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Project Structure

```text
Bus-Driver/
├── src/
│   ├── components/
│   │   └── Game/
│   │       └── gameBoard.jsx
│   ├── models/
│   │   ├── Card.js
│   │   └── player.js
│   ├── services/
│   │   ├── Deck.js
│   │   └── GameService.js
│   ├── App.jsx
│   └── App.css
└── package.json
```

## Learning Objectives

The main purpose of this project is to improve my understanding of:

- React components and state management
- JavaScript array methods
- Event handling
- Component communication
- Immutable state updates
- Game logic and algorithms
- Code organization
- Git version control

## Future Improvements

- [ ] Improve game board design
- [ ] Highlight the active pyramid row
- [ ] Highlight the selected card
- [ ] Improve game restart functionality
- [ ] Complete the game rules
- [ ] Add player scoring
- [ ] Implement the final Bus Driver game phase
- [ ] Add animations
- [ ] Improve mobile responsiveness
- [ ] Deploy the application online

## Project Status

Currently in development.

New features and improvements are being added as I continue learning React and JavaScript.

## Author

Kristo Kundrats

GitHub: [Kundratsk](https://github.com/Kundratsk)