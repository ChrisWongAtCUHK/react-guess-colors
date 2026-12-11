import { useState, useEffect, useCallback } from 'react'
import './App.css'

const HEX_CHARS = '0123456789ABCDEF'

function randomColor() {
  let color = '#'
  for (let i = 0; i < 6; i++) {
    color += HEX_CHARS[Math.floor(Math.random() * 16)]
  }
  return color
}

function shuffleArray(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function generateUniqueChoices(count = 3) {
  const choices = new Set()
  while (choices.size < count) {
    choices.add(randomColor())
  }
  return [...choices]
}

function App() {
  const [color, setColor] = useState('')
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)

  const startRound = useCallback(() => {
    const choices = generateUniqueChoices(3)
    const targetColor = choices[Math.floor(Math.random() * choices.length)]
    setColor(targetColor)
    setAnswers(shuffleArray(choices))
  }, [])

  useEffect(() => {
    startRound()
  }, [startRound])

  const handleAnswerClick = (answer) => {
    if (answer === color) {
      setResult(true)
      startRound()
    } else {
      setResult(false)
    }
  }

  return (
    <div className="app">
      <div className="game-card">
        <div
          className="guess-me"
          style={{ backgroundColor: color || '#e5e7eb' }}
          aria-label="Target color swatch"
        />

        <div className="choices">
          {answers.map((answer) => (
            <button
              key={answer}
              type="button"
              onClick={() => handleAnswerClick(answer)}
            >
              {answer}
            </button>
          ))}
        </div>

        {result === true && <p className="correct">Correct Answer!</p>}
        {result === false && <p className="wrong">Wrong Answer!</p>}
      </div>
    </div>
  )
}

export default App
