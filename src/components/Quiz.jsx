import { useState } from "react"
import Card from "./Card"
import ScoreSummary from "./ScoreSummary"

export default function Quiz({ cards, onRestart }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [results, setResults] = useState([])

  if (currentIndex >= cards.length) {
    return <ScoreSummary results={results} onRestart={onRestart} />
  }

  const recordResult = (answer) => {
    setResults([...results, { id: cards[currentIndex].id, answer }])
    setIsFlipped(false)
    setCurrentIndex(currentIndex + 1)
  }

  const card = cards[currentIndex]

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-gray-500 text-sm">
        {currentIndex + 1} / {cards.length}
      </p>

      <Card card={card} flipped={isFlipped} onFlip={() => setIsFlipped(true)} />

      {isFlipped ? (
        <div className="flex gap-3">
          <button
            className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            onClick={() => recordResult("correct")}
          >
            Correct
          </button>
          <button
            className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            onClick={() => recordResult("incorrect")}
          >
            Incorrect
          </button>
          <button
            className="px-5 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
            onClick={() => recordResult("skipped")}
          >
            Skip
          </button>
        </div>
      ) : (
        <p className="text-gray-400 text-sm">Click the card to reveal the answer</p>
      )}
    </div>
  )
}
