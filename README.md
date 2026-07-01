# Custom Flashcard Quiz App

An interactive flashcard quiz app built with **React** and **Vite**. Test your knowledge with a deck of flashcards—flip, grade, skip, and track your score.

## Features

- **Flip cards** — click to reveal the answer
- **Self-grade** — mark correct or incorrect after flipping
- **Skip cards** — move on without answering
- **Score summary** — see your results at the end
- **Restart quiz** — shuffle and play again

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build

```bash
npm run build
npm run preview
```

## Data

Flashcards live in `src/data/flashcards.json`. Add or edit entries in the JSON array:

```json
{ "id": 1, "question": "What is React?", "answer": "A JavaScript library for building user interfaces" }
```

## Tech Stack

- [React](https://react.dev) 19
- [Vite](https://vite.dev) 8
