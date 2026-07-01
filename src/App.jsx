import Quiz from "./components/Quiz"
import flashcards from "./data/flashcards.json"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Quiz cards={flashcards} onRestart={() => window.location.reload()} />
    </div>
  )
}
