export default function ScoreSummary({ results, onRestart }) {
  const total = results.length
  const correct = results.filter((r) => r.answer === "correct").length
  const incorrect = results.filter((r) => r.answer === "incorrect").length
  const skipped = results.filter((r) => r.answer === "skipped").length

  return (
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Quiz Complete!</h2>
      <div className="space-y-1 text-lg">
        <p className="text-green-600">Correct: {correct}</p>
        <p className="text-red-600">Incorrect: {incorrect}</p>
        <p className="text-gray-500">Skipped: {skipped}</p>
        <p className="text-gray-700 font-semibold pt-2">
          Total: {total} card{total !== 1 ? "s" : ""}
        </p>
      </div>
      <button
        className="mt-4 px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        onClick={onRestart}
      >
        Restart
      </button>
    </div>
  )
}
