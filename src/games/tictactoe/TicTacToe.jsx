import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const TicTacToe = () => {
  const [boxes, setBoxes] = useState(Array(9).fill(''))
  const [turnO, setTurnO] = useState(true)
  const [count, setCount] = useState(0)
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)
  const [showMessage, setShowMessage] = useState(false)

  const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8]
  ]

  const checkWinner = (currentBoxes) => {
    for (let pattern of winPatterns) {
      let pos1Val = currentBoxes[pattern[0]]
      let pos2Val = currentBoxes[pattern[1]]
      let pos3Val = currentBoxes[pattern[2]]

      if (pos1Val !== '' && pos2Val !== '' && pos3Val !== '') {
        if (pos1Val === pos2Val && pos2Val === pos3Val) {
          setWinner(pos1Val)
          setShowMessage(true)
          return true
        }
      }
    }
    return false
  }

  const checkDraw = () => {
    setIsDraw(true)
    setShowMessage(true)
  }

  const handleBoxClick = (index) => {
    if (boxes[index] !== '' || winner) return

    const newBoxes = [...boxes]
    newBoxes[index] = turnO ? 'O' : 'X'
    setBoxes(newBoxes)
    setTurnO(!turnO)
    
    const newCount = count + 1
    setCount(newCount)

    const isWinner = checkWinner(newBoxes)

    if (newCount === 9 && !isWinner) {
      checkDraw()
    }
  }

  const resetGame = () => {
    setBoxes(Array(9).fill(''))
    setTurnO(true)
    setCount(0)
    setWinner(null)
    setIsDraw(false)
    setShowMessage(false)
  }

  return (
    <div className="min-h-screen bg-[#003049] text-center">
      <Link to="/" className="inline-block mt-4 px-4 py-2 text-sm font-medium text-white bg-slate-700 rounded-lg hover:bg-slate-600 transition">
        ← Go Back
      </Link>
      {showMessage && (
        <div className="h-[40vmin]">  
          <p className="text-[8vmin] text-white">
            {isDraw ? 'Game Draw, Play Again' : `Congratulation winner is ${winner}`}
          </p>
          <button
            onClick={resetGame}
            className="px-4 py-4 text-[1.15rem] rounded-2xl border-none bg-black text-white cursor-pointer"
          >
            New Game
          </button>
        </div>
      )}
      
      <main>
        <h1 className="text-white text-4xl font-bold pt-8">Tic Tac Toe</h1>
        <h2 className="text-[wheat] text-2xl mt-2">The Game is ON, Let's Play</h2>
        
        <div className="h-[70vh] flex justify-center items-center">
          <div className="h-[60vh] w-[60vh] flex flex-wrap justify-center items-center gap-[1.5vmin]">
            {boxes.map((box, index) => (
              <button
                key={index}
                onClick={() => handleBoxClick(index)}
                disabled={box !== '' || winner !== null}
                className="h-[18vmin] w-[18vmin] rounded-2xl border-none shadow-[0_0_1rem_rgba(0,0,0,0.3)] text-[8vmin] cursor-pointer"
                style={{ 
                  color: box === 'O' ? '#ff930a' : box === 'X' ? '#b3e9c7' : 'brown'
                }}
              >
                {box}
              </button>
            ))}
          </div>
        </div>
        
        <button
          onClick={resetGame}
          className="px-4 py-4 text-[1.15rem] rounded-2xl border-none bg-black text-white cursor-pointer mb-8"
        >
          Reset Game
        </button>
      </main>
    </div>
  )
}

export default TicTacToe
