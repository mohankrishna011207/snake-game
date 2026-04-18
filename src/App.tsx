import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 font-sans overflow-x-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-150 contrast-150" />
      </div>

      <header className="relative z-10 p-6 flex justify-between items-center border-bottom border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-cyan-500 to-pink-500 p-2 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Gamepad2 size={24} className="text-black" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase italic leading-none">
              Neon<span className="text-cyan-400">Arcade</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">Retro Fusion v1.0</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold text-white/50">
          <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
            <Sparkles size={14} /> Games
          </a>
          <a href="#" className="hover:text-pink-400 transition-colors flex items-center gap-2">
            <Music size={14} /> Playlist
          </a>
          <button className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all">
            Login
          </button>
        </nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Section - Placeholder for side info or extra tools */}
        <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2 text-cyan-400">
              <Sparkles size={16} /> Current Event
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-xs text-white/60 leading-relaxed">
                  Join the Neon Marathon! High scores get exclusive badges and new snake skins.
                </p>
              </div>
              <button className="w-full text-[10px] font-bold uppercase tracking-widest py-3 border border-white/20 rounded-xl hover:bg-white hover:text-black transition-all">
                Learn More
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <MusicPlayer />
          </motion.div>
        </div>

        {/* Center Section - The Game */}
        <div className="lg:col-span-6 flex flex-col items-center order-1 lg:order-2">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full"
          >
            <SnakeGame />
          </motion.div>
        </div>

        {/* Right Section - Leaderboard etc */}
        <div className="lg:col-span-3 space-y-8 order-3">
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <h2 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2 text-pink-400">
              <Trophy size={16} /> Leaderboard
            </h2>
            <div className="space-y-4">
              {[
                { name: 'X_Snake_X', score: 2450 },
                { name: 'NeonRider', score: 2120 },
                { name: 'SynthLord', score: 1890 },
                { name: 'CyberGal', score: 1540 },
              ].map((user, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-white/30">0{i + 1}</span>
                    <span className="text-sm font-medium">{user.name}</span>
                  </div>
                  <span className="text-sm font-mono text-cyan-400">{user.score}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="aspect-square bg-gradient-to-br from-cyan-500/20 to-pink-500/20 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
              <Gamepad2 size={32} className="text-white/60" />
            </div>
            <h3 className="text-lg font-bold mb-2">Challenge Friends</h3>
            <p className="text-xs text-white/40 mb-6">Send a duel request and compete for the top spot live.</p>
            <button className="bg-cyan-500 text-black text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105 transition-all active:scale-95">
              Send Invite
            </button>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 p-12 border-t border-white/5 mt-12 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <div className="bg-white p-1 rounded">
              <Gamepad2 size={16} className="text-black" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest">NeonArcade © 2026</p>
          </div>
          
          <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest text-white/30">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const Trophy = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 22V18" />
    <path d="M14 22V18" />
    <path d="M18 4H6v7a6 6 0 0 0 12 0V4Z" />
  </svg>
);
