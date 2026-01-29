import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const StonePaperScissor = () => {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [message, setMessage] = useState('Play Your Move');
  const [messageColor, setMessageColor] = useState('text-cyan-400');
  const [userChoice, setUserChoice] = useState(null);
  const [compChoice, setCompChoice] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const choices = [
    { 
      id: 'rock', 
      name: 'Rock', 
      emoji: '🪨',
      gradient: 'from-slate-600 to-slate-800'
    },
    { 
      id: 'paper', 
      name: 'Paper', 
      emoji: '📄',
      gradient: 'from-blue-500 to-blue-700'
    },
    { 
      id: 'scissors', 
      name: 'Scissors', 
      emoji: '✂️',
      gradient: 'from-red-500 to-red-700'
    }
  ];

  const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const ranIdx = Math.floor(Math.random() * 3);
    return options[ranIdx];
  };

  const determineWinner = (user, comp) => {
    if (user === comp) return 'draw';
    
    if (
      (user === 'rock' && comp === 'scissors') ||
      (user === 'paper' && comp === 'rock') ||
      (user === 'scissors' && comp === 'paper')
    ) {
      return 'win';
    }
    return 'lose';
  };

  const playGame = (selectedChoice) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setUserChoice(selectedChoice);
    
    // Simulate thinking delay
    setTimeout(() => {
      const computerChoice = genCompChoice();
      setCompChoice(computerChoice);
      
      const result = determineWinner(selectedChoice, computerChoice);
      
      if (result === 'win') {
        setUserScore(prev => prev + 1);
        setMessage('🎉 You Win!');
        setMessageColor('text-emerald-400');
      } else if (result === 'lose') {
        setCompScore(prev => prev + 1);
        setMessage('💔 You Lose');
        setMessageColor('text-rose-400');
      } else {
        setMessage('🤝 Draw Game');
        setMessageColor('text-amber-400');
      }
      
      setTimeout(() => {
        setIsAnimating(false);
        setUserChoice(null);
        setCompChoice(null);
      }, 2000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Main container */}
      <div className="relative z-10 max-w-4xl w-full">
        <Link to="/" className="inline-block mb-4 px-4 py-2 text-sm font-medium text-white bg-slate-700 rounded-lg hover:bg-slate-600 transition">
          ← Go Back
        </Link>
        {/* Title */}
        <h1 className="text-6xl md:text-7xl font-black text-center mb-12 bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl tracking-tight">
          ROCK PAPER SCISSORS
        </h1>

        {/* Score Board */}
        <div className="flex justify-center gap-8 mb-12">
          <div className="bg-linear-to-br from-cyan-500/20 to-cyan-600/20 backdrop-blur-lg border border-cyan-400/30 rounded-2xl p-6 min-w-40 shadow-2xl">
            <p className="text-7xl font-black text-cyan-400 mb-2">{userScore}</p>
            <p className="text-xl font-bold text-cyan-200 uppercase tracking-wider">You</p>
          </div>
          <div className="bg-linear-to-br from-rose-500/20 to-rose-600/20 backdrop-blur-lg border border-rose-400/30 rounded-2xl p-6 min-w-40 shadow-2xl">
            <p className="text-7xl font-black text-rose-400 mb-2">{compScore}</p>
            <p className="text-xl font-bold text-rose-200 uppercase tracking-wider">CPU</p>
          </div>
        </div>

        {/* Battle Display */}
        <div className="mb-12">
          <div className={`text-center text-4xl md:text-5xl font-black ${messageColor} transition-all duration-300 drop-shadow-lg`}>
            {message}
          </div>
          
          {(userChoice || compChoice) && (
            <div className="flex justify-center gap-8 mt-8 items-center">
              <div className="text-8xl animate-bounce">
                {choices.find(c => c.id === userChoice)?.emoji}
              </div>
              <div className="text-4xl text-white/50">VS</div>
              <div className="text-8xl animate-bounce animation-delay-200">
                {choices.find(c => c.id === compChoice)?.emoji}
              </div>
            </div>
          )}
        </div>

        {/* Choices */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {choices.map((choice, index) => (
            <button
              key={choice.id}
              onClick={() => playGame(choice.id)}
              disabled={isAnimating}
              className={`group relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-linear-to-br ${choice.gradient} 
                shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-[0_0_40px_rgba(139,92,246,0.6)]
                active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                border-4 border-white/20 hover:border-white/40
                animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-linear-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full">
                <span className="text-7xl md:text-8xl mb-2 transform group-hover:rotate-12 transition-transform duration-300">
                  {choice.emoji}
                </span>
                <span className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider drop-shadow-lg">
                  {choice.name}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Instructions */}
        <div className="text-center mt-12 text-slate-400 text-lg font-medium">
          Click on your choice to play!
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default StonePaperScissor;