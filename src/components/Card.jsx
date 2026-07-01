export default function Card({ card, flipped, onFlip }) {
  return (
    <div className="card-wrap" onClick={onFlip}>
      <div className={`card-inner${flipped ? " flipped" : ""}`}>
        <div className="card-face card-front">
          <p>{card.question}</p>
        </div>
        <div className="card-face card-back">
          <p>{card.answer}</p>
        </div>
      </div>
    </div>
  )
}
