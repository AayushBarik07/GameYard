import { useEffect, useRef, useState } from "react";
import { Link } from 'react-router-dom';

const generateShuffledNumbers = () => {
  const numbers = Array.from({ length: 100 }, (_, i) => i + 1);
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
  return numbers;
};

const Game = ({ onNumberClick, clickedNumbers }) => {
  const [numbers, setNumbers] = useState([]);

  useEffect(() => {
    setNumbers(generateShuffledNumbers());
  }, []);

  const handleRestart = () => {
    setNumbers(generateShuffledNumbers());
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="grid grid-cols-10 gap-1.5 sm:gap-2 max-w-full">
        {numbers.map((num) => {
          const isClicked = clickedNumbers.includes(num);
          return (
            <button
              key={num}
              onClick={() => onNumberClick(num)}
              disabled={isClicked}
              className={`
                w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10
                text-xs sm:text-sm font-semibold
                flex items-center justify-center
                rounded-md
                transition-all duration-200
                select-none
                ${
                  isClicked
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 scale-95"
                    : "bg-slate-800/80 text-slate-200 border border-slate-600/50 hover:bg-slate-700 hover:border-slate-500 hover:scale-105 active:scale-95 cursor-pointer"
                }
              `}
            >
              {num}
            </button>
          );
        })}
      </div>

      <button
        onClick={handleRestart}
        className="mt-2 bg-linear-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold px-6 py-2.5 rounded-lg shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
      >
        🔄 Shuffle
      </button>
    </div>
  );
};

export default function NumberFinder() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [nextNumber, setNextNumber] = useState(1);
  const [clickedNumbers, setClickedNumbers] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && !isComplete) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, isComplete]);

  const formatTime = () => {
    const minutes = String(Math.floor(time / 60)).padStart(2, "0");
    const seconds = String(time % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleNumberClick = (num) => {
    if (!isRunning) {
      setIsRunning(true);
    }

    if (num === nextNumber) {
      setClickedNumbers((prev) => [...prev, num]);
      setNextNumber((prev) => prev + 1);

      if (num === 100) {
        setIsComplete(true);
        setIsRunning(false);
      }
    }
  };

  const restartGame = () => {
    setIsRunning(false);
    setTime(0);
    setNextNumber(1);
    setClickedNumbers([]);
    setIsComplete(false);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="w-full max-w-4xl relative z-10">
        <Link to="/" className="inline-block mb-4 px-4 py-2 text-sm font-medium text-white bg-slate-700 rounded-lg hover:bg-slate-600 transition">
          ← Go Back
        </Link>
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-slate-700/50 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="text-3xl sm:text-4xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              ⏱ {formatTime()}
            </div>
            <div className="hidden sm:block w-px h-12 bg-slate-600"></div>
            <div className="text-lg sm:text-xl font-semibold text-slate-300">
              Next: <span className="text-2xl sm:text-3xl text-blue-400">{nextNumber}</span>
            </div>
          </div>

          <button
            onClick={restartGame}
            className="bg-linear-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
          >
            🔄 RESTART
          </button>
        </div>

        {/* Game Status */}
        {isComplete && (
          <div className="mb-6 bg-linear-to-r from-emerald-500/20 to-green-500/20 border border-emerald-500/50 rounded-xl p-4 text-center animate-pulse">
            <p className="text-xl sm:text-2xl font-bold text-emerald-300">
              🎉 Completed in {formatTime()}!
            </p>
          </div>
        )}

        {!isRunning && !isComplete && (
          <div className="mb-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 text-center">
            <p className="text-base sm:text-lg text-slate-300">
              Click numbers from <span className="text-blue-400 font-bold">1 to 100</span> in order
            </p>
          </div>
        )}

        {/* Game Grid */}
        <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-slate-700/50 shadow-2xl">
          <Game onNumberClick={handleNumberClick} clickedNumbers={clickedNumbers} />
        </div>

        {/* Progress Bar */}
        <div className="mt-6 bg-slate-800/50 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-slate-700/50">
          <div
            className="h-full bg-linear-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
            style={{ width: `${(clickedNumbers.length / 100) * 100}%` }}
          ></div>
        </div>
        <p className="text-center mt-2 text-sm text-slate-400">
          Progress: {clickedNumbers.length}/100
        </p>
      </div>
    </div>
  );
}