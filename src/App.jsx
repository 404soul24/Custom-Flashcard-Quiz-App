import Quiz from "./components/Quiz"
import flashcards from "./data/flashcards.json"

export default function App() {
  return (
    <div className="app">
      <Quiz cards={flashcards} onRestart={() => window.location.reload()} />
    </div>
  )
}
