export default function ScoreSummary({ results, onRestart }) {
  const { correct, incorrect, skipped } = results.reduce(
    (acc, r) => { acc[r.answer]++; return acc },
    { correct: 0, incorrect: 0, skipped: 0 }
  )
  const total = results.length

  return (
    <div className="summary">
      <h2>Quiz Complete!</h2>
      <div className="scores">
        <p className="correct">Correct: {correct}</p>
        <p className="incorrect">Incorrect: {incorrect}</p>
        <p className="skipped">Skipped: {skipped}</p>
        <p className="total">Total: {total} card{total !== 1 ? "s" : ""}</p>
      </div>
      <button className="btn-restart" onClick={onRestart}>Restart</button>
    </div>
  )
}
