# GameYard

A small, dark-themed mini game arcade built with React and Tailwind CSS. This app focuses on clean UI, quick game selection, and simple navigation.

## Features

- Game selection homepage with responsive card grid
- Individual game pages with a “Go Back” link
- Keyboard-friendly interactions and visible focus states
- Vite-powered dev server

## Games

- Stone Paper Scissors
- Tic Tac Toe
- Find the Number (1–100)
- Sudoku

## Routes

- `/` — Homepage
- `/games/stonepaperscissors`
- `/games/tictactoe`
- `/games/find-number`
- `/games/sudoku`

## Live Demo

- https://game-yard-amber.vercel.app/

## Tech Stack

- React
- React Router
- Tailwind CSS (v4)
- Vite

## Project Structure

```
src/
	components/
		Homepage.jsx
	games/
		stonepaperscissors/
			StonePaperScissor.jsx
		tictactoe/
			TicTacToe.jsx
		number-finder/
			NumberFinder.jsx
		sudoku/
			Home.jsx
	App.jsx
	main.jsx
	index.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- Tailwind is configured via `@import "tailwindcss";` in `src/index.css`.
- Navigation is handled with React Router in `App.jsx` and `main.jsx`.
