import React, { useState } from 'react'

const games = [
  {
    name: 'Stone Paper Scissors',
    slug: '/games/stonepaperscissors',
    detail: 'Throw your pick and see who blinks first.',
    status: 'active',
    color: 'from-orange-400 to-red-500',
    icon: '✊',
  },
  {
    name: 'Tic Tac Toe',
    slug: '/games/tictactoe',
    detail: 'Three-in-a-row battles that wrap up fast.',
    status: 'active',
    color: 'from-blue-400 to-cyan-500',
    icon: '⭕',
  },
  {
    name: 'Find the Number',
    slug: '/games/find-number',
    detail: 'Guess the hidden number with gentle hints.',
    status: 'active',
    color: 'from-green-400 to-emerald-500',
    icon: '🔢',
  },
  {
    name: 'Sudoku',
    slug: '/games/sudoku',
    detail: 'Fill the grid, keep it tidy, sip some tea.',
    status: 'active',
    color: 'from-purple-400 to-pink-500',
    icon: '🧩',
  },
  {
    name: 'Word Search',
    slug: '/games/word-search',
    detail: 'Hunt hidden words across the grid, one letter at a time.',
    status: 'active',
    color: 'from-teal-400 to-indigo-500',
    icon: '🔍',
  },
]

const Homepage = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <div className="min-h-screen bg-zinc-950 relative overflow-hidden">
      {/* Grain texture overlay */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay">
        <svg className="w-full h-full">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Animated gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        {/* Header */}
        <header className="mb-20 space-y-8">
          <div className="inline-flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full animate-pulse" />
            </div>
            <span className="text-zinc-400 text-sm tracking-widest uppercase font-mono">
              4 Games Ready
            </span>
          </div>

          <div className="space-y-6">
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter">
              <span className="block bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-transparent drop-shadow-2xl">
                ARCADE
              </span>
              <span className="block text-5xl md:text-6xl bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent mt-2">
                COLLECTION
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light max-w-2xl leading-relaxed">
              No accounts. No downloads. Just pure, distilled fun in your browser.
            </p>
          </div>
        </header>

        {/* Games Grid */}
        <section className="space-y-8">
          <div className="flex items-baseline gap-4 border-b border-zinc-800 pb-4">
            <h2 className="text-2xl font-bold text-zinc-100 tracking-tight">Select Game</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {games.map((game, index) => (
              <a
                key={game.slug}
                href={game.slug}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative block"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card background with border */}
                <div className="relative h-full bg-zinc-900 rounded-2xl border-2 border-zinc-800 overflow-hidden transition-all duration-500 group-hover:border-zinc-700 group-hover:scale-[1.02]">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Scanline effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent animate-scan" />
                  </div>

                  {/* Content */}
                  <div className="relative p-8 flex flex-col h-full min-h-[240px]">
                    {/* Icon and status */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-20 blur-xl rounded-full scale-150`} />
                        <div className="relative text-6xl transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                          {game.icon}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/50 border border-zinc-700/50">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Live</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-black text-zinc-100 mb-3 tracking-tight leading-none">
                      {game.name}
                    </h3>

                    {/* Description */}
                    <p className="text-zinc-400 mb-6 leading-relaxed flex-grow">
                      {game.detail}
                    </p>

                    {/* Play button */}
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${game.color} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300`} />
                      <div className="relative flex items-center justify-between px-6 py-4 bg-zinc-800 rounded-xl border border-zinc-700 group-hover:bg-zinc-700 transition-all duration-300">
                        <span className="text-zinc-100 font-bold tracking-wide">PLAY NOW</span>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center transform transition-transform duration-300 group-hover:translate-x-1">
                            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-10 rounded-bl-full`} />
                    </div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${game.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`} />
              </a>
            ))}
          </div>
        </section>

        {/* Footer info */}
        <footer className="mt-20 pt-12 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-zinc-500 text-sm font-mono">
                All games optimized for keyboard and touch controls
              </p>
              <p className="text-zinc-600 text-xs font-mono">
                Made for instant fun • No registration required
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-400 text-xs font-mono uppercase tracking-wider">Free Forever</span>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(1.05); }
          66% { transform: translate(30px, -20px) scale(0.95); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -40px) scale(1.08); }
        }

        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 25s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 30s ease-in-out infinite;
        }

        .animate-scan {
          animation: scan 8s linear infinite;
        }
      `}</style>
    </div>
  )
}

export default Homepage