import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('')
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(false)

  const randomColor = () => {
    const letters = '0123456789ABCDEF'
    let color = '#'
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)]
    }
    return color
  }

  const generateColors = () => {
    const actualColor = randomColor()
    setColor(actualColor)
    setAnswers(
      [actualColor, randomColor(), randomColor()].sort(
        () => Math.random() - 0.5,
      ),
    )
  }

  useEffect(() => {
    generateColors()
  }, [])

  const handleAnswerClick = (answer) => {
    if (answer === color) {
      setResult(true)
      generateColors()
    } else {
      setResult(false)
    }
  }

  return (
    <div className="app">
      <div>
        <div className="guess-me" style={{ backgroundColor: color }}></div>

        {answers.map((answer) => (
          <button key={answer} onClick={() => handleAnswerClick(answer)}>
            {answer}
          </button>
        ))}
        {result === true && <p className="correct">Correct Answer!</p>}
        {result === false && <p className="wrong">Wrong Answer!</p>}
      </div>
    </div>
  )
}

export default App
