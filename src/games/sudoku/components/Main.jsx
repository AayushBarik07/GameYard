import { useState } from "react";
import Game from "./Game";

function Main() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState(45);
  const [showTip, setShowTip] = useState(true);

  const difficultyInfo = {
    35: { name: "Easy Peasy", emoji: "😊", desc: "Perfect for warming up your brain", color: "text-green-600" },
    45: { name: "Medium Spice", emoji: "🤔", desc: "A good challenge for most players", color: "text-yellow-600" },
    55: { name: "Hard Mode", emoji: "😰", desc: "For the brave puzzle masters only!", color: "text-red-600" }
  };

  return (
    <main className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-3xl w-full mx-auto border-4 border-indigo-100">
      {/* Header with personality */}
      <div className="text-center mb-8">
        <div className="inline-block relative">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center gap-3 mb-2">
            <i className="fas fa-th text-indigo-600 animate-pulse"></i>
            Sudoku Zone
          </h1>
          <div className="absolute -top-2 -right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full rotate-12 shadow-md">
            FUN!
          </div>
        </div>
        <p className="text-gray-600 mt-3 text-lg font-medium">
          Your brain's favorite workout session 🧠
        </p>
      </div>

      {/* Start Screen */}
      {!started && (
        <div className="flex flex-col items-center justify-center min-h-[450px] text-center relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-30 -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-200 rounded-full blur-3xl opacity-30 translate-x-16 translate-y-16"></div>
          
          <div className="relative z-10">
            <div className="mb-6 relative">
              <i className="fas fa-gamepad text-7xl text-indigo-600 animate-bounce drop-shadow-lg"></i>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-gray-800/20 rounded-full blur-sm"></div>
            </div>
            
            <h2 className="text-4xl font-bold text-gray-800 mb-3">
              Let's Play! 🎮
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-md mx-auto leading-relaxed">
              Pick your challenge level and let's see what you've got!<br />
              <span className="text-sm text-gray-500 italic">No pressure, just puzzles 😉</span>
            </p>

            {/* Difficulty selector with personality */}
            <div className="mb-8">
              <label className="font-bold mb-4 text-gray-800 text-lg block">
                How brave are you feeling today?
              </label>
              
              <div className="flex gap-4 justify-center mb-4">
                {Object.entries(difficultyInfo).map(([value, info]) => (
                  <button
                    key={value}
                    onClick={() => setDifficulty(Number(value))}
                    className={`px-6 py-4 rounded-xl font-bold transition-all transform hover:scale-105 border-3 ${
                      difficulty === Number(value)
                        ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-105 border-indigo-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400"
                    }`}
                  >
                    <div className="text-2xl mb-1">{info.emoji}</div>
                    <div className="text-sm font-semibold">{info.name}</div>
                  </button>
                ))}
              </div>
              
              {/* Dynamic description */}
              <div className={`text-center p-3 rounded-lg bg-linear-to-r from-gray-50 to-gray-100 border-2 border-dashed ${difficultyInfo[difficulty].color.replace('text', 'border')}`}>
                <p className={`font-semibold ${difficultyInfo[difficulty].color}`}>
                  {difficultyInfo[difficulty].desc}
                </p>
              </div>
            </div>

            <button
              onClick={() => setStarted(true)}
              className="group px-12 py-5 rounded-2xl text-white font-black text-xl bg-linear-to-r from-indigo-500 via-purple-600 to-pink-500 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all transform hover:scale-105 relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></span>
              <span className="relative flex items-center gap-3">
                <i className="fas fa-play"></i>
                Let's Do This!
                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
              </span>
            </button>
            
            <p className="text-xs text-gray-500 mt-4 italic">
              ⏱️ Your time starts when you begin playing
            </p>
          </div>
        </div>
      )}

      {/* Game with back button */}
      {started && (
        <div>
          <button
            onClick={() => setStarted(false)}
            className="mb-4 px-4 rounded-lg text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2 hover:gap-3 transition-all group"
          >
            <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
            Back to Start
          </button>
          <Game difficulty={difficulty} />
        </div>
      )}
    </main>
  );
}

export default Main