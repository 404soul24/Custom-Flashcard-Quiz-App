export default function Card({ card, flipped, onFlip }) {
  return (
    <div
      className="perspective-[1000px] w-80 h-52 cursor-pointer"
      onClick={onFlip}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className="absolute inset-0 bg-white rounded-xl shadow-lg flex items-center justify-center p-6 [backface-visibility:hidden]">
          <p className="text-lg font-semibold text-gray-800 text-center">
            {card.question}
          </p>
        </div>
        <div className="absolute inset-0 bg-indigo-500 rounded-xl shadow-lg flex items-center justify-center p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-lg font-semibold text-white text-center">
            {card.answer}
          </p>
        </div>
      </div>
    </div>
  )
}
