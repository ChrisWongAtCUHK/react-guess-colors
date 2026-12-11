import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('')

  useEffect(() => {
    const randomColor = () => {
      const letters = '0123456789ABCDEF'
      let color = '#'
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)]
      }
      return color
    }

    setColor(randomColor())
  }, [])

  return (
    <div className="app">
      <div className="guess-me" style={{ backgroundColor: color }}></div>
    </div>
  )
}

export default App
