import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Song } from '../types';

const DUMMY_SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'Cyber Synth AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/300/300',
  },
  {
    id: '2',
    title: 'Digital Pulse',
    artist: 'Arcade Mind AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/300/300',
  },
  {
    id: '3',
    title: 'Synthwave Echo',
    artist: 'Binary Beat AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/300/300',
  },
];

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSong = DUMMY_SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 w-full max-w-md shadow-[0_0_50px_-12px_rgba(0,255,255,0.3)]">
      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={handleNext}
      />

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <motion.div
            key={currentSong.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-24 h-24 shrink-0"
          >
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-2xl animate-pulse" />
            <img
              src={currentSong.cover}
              alt={currentSong.title}
              className="w-full h-full object-cover rounded-2xl border border-white/20 relative z-10"
              referrerPolicy="no-referrer"
            />
            {isPlaying && (
              <div className="absolute -bottom-1 -right-1 bg-cyan-500 p-1.5 rounded-full z-20 shadow-lg">
                <div className="flex gap-0.5 items-end h-3 w-3">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: ['20%', '80%', '20%'] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1 bg-white rounded-full"
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <div className="flex flex-col min-w-0">
            <h3 className="text-white font-bold text-lg truncate tracking-tight">{currentSong.title}</h3>
            <p className="text-cyan-400/70 text-sm font-medium">{currentSong.artist}</p>
            <div className="flex items-center gap-1.5 mt-2 bg-white/5 py-1 px-2.5 rounded-full w-fit">
              <Music size={12} className="text-white/40" />
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">AI Generated</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              initial={false}
              animate={{ width: `${(currentTime / duration) * 100}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            />
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/30 tracking-tighter">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between px-2">
          <button className="text-white/40 hover:text-white transition-colors">
            <Volume2 size={20} />
          </button>
          
          <div className="flex items-center gap-8">
            <button
              onClick={handlePrev}
              className="text-white/60 hover:text-cyan-400 transition-all hover:scale-110 active:scale-95"
            >
              <SkipBack size={28} />
            </button>
            
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-black shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] transition-all hover:scale-110 active:scale-90"
            >
              {isPlaying ? <Pause fill="black" size={24} /> : <Play fill="black" size={24} className="ml-1" />}
            </button>
            
            <button
              onClick={handleNext}
              className="text-white/60 hover:text-cyan-400 transition-all hover:scale-110 active:scale-95"
            >
              <SkipForward size={28} />
            </button>
          </div>
          
          <div className="w-5" /> {/* Spacer */}
        </div>
      </div>
    </div>
  );
}
