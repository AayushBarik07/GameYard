import { Routes, Route } from 'react-router-dom'
import Homepage from './components/Homepage'
import TicTacToe from './games/tictactoe/TicTacToe'
import HomePage from './games/sudoku/Home'
import StonePaperScissor from './games/stonepaperscissors/StonePaperScissor'
import NumberFinder from './games/number-finder/NumberFinder'
import GameBoard from './games/word-search/GameBoard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/games/stonepaperscissors" element={<StonePaperScissor />} />
      <Route path="/games/tictactoe" element={<TicTacToe />} />
      <Route path="/games/sudoku" element={<HomePage />} />
      <Route path="/games/find-number" element={<NumberFinder />} />
      <Route path="/games/word-search" element={<GameBoard />} />
    </Routes>
  )
}

export default App
