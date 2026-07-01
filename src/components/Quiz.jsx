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
    <div className="quiz">
      <p className="progress">
        {currentIndex + 1} / {cards.length}
      </p>

      <Card card={card} flipped={isFlipped} onFlip={() => setIsFlipped(true)} />

      {isFlipped ? (
        <div className="actions">
          <button className="btn-correct" onClick={() => recordResult("correct")}>Correct</button>
          <button className="btn-incorrect" onClick={() => recordResult("incorrect")}>Incorrect</button>
          <button className="btn-skip" onClick={() => recordResult("skipped")}>Skip</button>
        </div>
      ) : (
        <p className="hint">Click the card to reveal the answer</p>
      )}
    </div>
  )
}
