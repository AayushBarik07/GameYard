import { useEffect, useRef, useState } from "react";

const emptyBoard = () =>
  Array.from({ length: 9 }, () => Array(9).fill(0));

export default function Game({ difficulty }) {
  const inputsRef = useRef([]);
  const [board, setBoard] = useState(emptyBoard());
  const [solution, setSolution] = useState(emptyBoard());
  const [initialBoard, setInitialBoard] = useState(emptyBoard());
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [moves, setMoves] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    let timer = null;
    if (isActive) {
      timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isActive]);

  const formatTime = () =>
    `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
      seconds % 60
    ).padStart(2, "0")}`;

  /* ---------------- SUDOKU LOGIC ---------------- */

  const isValid = (board, r, c, n) => {
    for (let i = 0; i < 9; i++) {
      if (board[r][i] === n || board[i][c] === n) return false;
    }
    const sr = Math.floor(r / 3) * 3;
    const sc = Math.floor(c / 3) * 3;
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        if (board[sr + i][sc + j] === n) return false;
    return true;
  };

  const fillBoard = (b) => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (b[r][c] === 0) {
          for (let n of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
            if (isValid(b, r, c, n)) {
              b[r][c] = n;
              if (fillBoard(b)) return true;
              b[r][c] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  };

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  const generatePuzzle = (resetTimer = false) => {
    const full = emptyBoard();
    fillBoard(full);
    setSolution(full.map((r) => [...r]));

    const puzzle = full.map((r) => [...r]);
    let remove = difficulty;
    while (remove--) {
      const r = Math.floor(Math.random() * 9);
      const c = Math.floor(Math.random() * 9);
      puzzle[r][c] = 0;
    }
    setBoard(puzzle);
    setInitialBoard(puzzle.map((r) => [...r]));
    
    // Reset stats
    setMoves(0);
    setMistakes(0);
    
    if (resetTimer) {
      setSeconds(0);
      setIsActive(true);
    }
  };

  useEffect(() => {
    generatePuzzle(true);
  }, []);

  /* ---------------- INPUT HANDLER ---------------- */

  const handleChange = (r, c, val) => {
    if (val < 1 || val > 9) return;
    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = val;
    setBoard(newBoard);
    setMoves(moves + 1);
    
    // Check if the move is correct
    if (val !== solution[r][c]) {
      setMistakes(mistakes + 1);
    }
    
    // Check if puzzle is solved
    checkWin(newBoard);
  };

  const checkWin = (currentBoard) => {
    // Check if all cells are filled
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currentBoard[r][c] === 0) return;
      }
    }
    
    // Check if solution matches
    let solved = true;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currentBoard[r][c] !== solution[r][c]) {
          solved = false;
          break;
        }
      }
      if (!solved) break;
    }
    
    if (solved) {
      setIsActive(false);
      setTimeout(() => {
        alert(`🎉 Congratulations! You solved it! 🎉\n\n⏱️ Time: ${formatTime()}\n🎯 Moves: ${moves}\n❌ Mistakes: ${mistakes}`);
      }, 100);
    }
  };

  const restartGame = () => {
    setBoard(initialBoard.map((r) => [...r]));
    setSeconds(0);
    setMoves(0);
    setMistakes(0);
    setIsActive(true);
  };

  const newGame = () => {
    generatePuzzle(true);
  };

  const giveHint = () => {
    // Find empty cells
    const emptyCells = [];
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          emptyCells.push({ r, c });
        }
      }
    }
    
    if (emptyCells.length === 0) {
      alert('No empty cells to fill!');
      return;
    }
    
    // Pick random empty cell
    const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = solution[r][c];
    setBoard(newBoard);
    setMoves(moves + 1);
  };

  const solvePuzzle = () => {
    setBoard(solution.map((r) => [...r]));
    setIsActive(false);
  };

  /* ---------------- RENDER ---------------- */

  return (
    <>
      {/* Info Bar */}
      <div className="flex justify-between items-center mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-xl shadow-lg">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <i className="fas fa-clock animate-pulse"></i>
          <span>Time:</span>
          <span className="bg-white/20 px-3 py-1 rounded-lg font-mono text-xl">
            {formatTime()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-white/20 px-3 py-1 rounded-lg font-semibold">
            {difficulty === 35 ? "Easy" : difficulty === 45 ? "Medium" : "Hard"}
          </span>
        </div>
      </div>

      {/* Sudoku Grid */}
      <div className="grid grid-cols-9 gap-0 p-4 bg-white rounded-xl shadow-xl">
        {board.flat().map((val, i) => {
          const r = Math.floor(i / 9);
          const c = i % 9;
          const isInitial = initialBoard[r][c] !== 0;
          const isCorrect = val !== 0 && val === solution[r][c];
          const isWrong = val !== 0 && val !== solution[r][c];
          
          return (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              type="number"
              value={val || ""}
              disabled={isInitial}
              onChange={(e) => handleChange(r, c, Number(e.target.value))}
              className={`w-12 h-12 text-center font-bold border text-lg transition-all
                ${isInitial ? "bg-gray-200 text-gray-800 cursor-not-allowed" : "bg-white"}
                ${isCorrect && !isInitial ? "text-green-600" : ""}
                ${isWrong ? "text-red-600 bg-red-50" : ""}
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:scale-105 focus:z-10
                hover:bg-blue-50
                ${(c + 1) % 3 === 0 && c < 8 ? "border-r-2 border-r-gray-800" : ""}
                ${(r + 1) % 3 === 0 && r < 8 ? "border-b-2 border-b-gray-800" : ""}
              `}
              style={{ MozAppearance: "textfield" }}
            />
          );
        })}
      </div>

      {/* Stats */}
      <div className="flex justify-around mt-6 p-4 bg-gray-100 rounded-xl">
        <div className="flex items-center gap-2 text-gray-700 font-semibold">
          <i className="fas fa-puzzle-piece text-indigo-600"></i>
          <span>Moves: {moves}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700 font-semibold">
          <i className="fas fa-exclamation-triangle text-red-500"></i>
          <span>Mistakes: {mistakes}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <button
          onClick={restartGame}
          className="px-5 py-3 rounded-lg text-white font-bold flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          <i className="fas fa-redo"></i> Restart
        </button>
        <button
          onClick={newGame}
          className="px-5 py-3 rounded-lg text-white font-bold flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          <i className="fas fa-plus"></i> New Game
        </button>
        <button
          onClick={giveHint}
          className="px-5 py-3 rounded-lg text-white font-bold flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          <i className="fas fa-lightbulb"></i> Hint
        </button>
        <button
          onClick={solvePuzzle}
          className="px-5 py-3 rounded-lg text-gray-800 font-bold flex items-center gap-2 bg-gradient-to-r from-yellow-300 to-orange-300 hover:from-yellow-400 hover:to-orange-400 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          <i className="fas fa-check-circle"></i> Solve
        </button>
      </div>
    </>
  );
}
