'use client';
import { motion } from 'framer-motion';
import { Clapperboard, Wifi, WifiOff, Pause, Play, Check, Circle } from 'lucide-react';

/**
 * Header — 72px top bar with studio title, connection status, and control buttons.
 */
export default function Header({ isConnected, isRunning, onPause, onResume, onFinalize, isPaused }) {
  return (
    <header
      className="h-[72px] flex items-center justify-between px-6 border-b glass-panel"
      style={{ borderColor: 'rgba(124, 58, 237, 0.2)' }}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Clapperboard size={24} style={{ color: '#7C3AED' }} />
        </motion.div>
        <div>
          <h1
            className="text-lg font-bold tracking-wider text-gradient"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ANIME DIRECTOR
          </h1>
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ color: 'rgba(0, 229, 255, 0.6)' }}
          >
            V3 STUDIO
          </span>
        </div>
      </div>

      {/* Center: Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <motion.div
            animate={isConnected ? { opacity: [1, 0.4, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isConnected
              ? <Wifi size={14} style={{ color: '#39FF14' }} />
              : <WifiOff size={14} style={{ color: '#FF006E' }} />
            }
          </motion.div>
          <span className="text-xs" style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}>
            {isConnected ? 'LIVE' : 'OFFLINE'}
          </span>
        </div>

        {isRunning && (
          <motion.div
            className="flex items-center gap-2 px-3 py-1 rounded-full text-xs"
            style={{
              background: 'rgba(124, 58, 237, 0.15)',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              fontFamily: 'var(--font-display)',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Circle size={8} fill="#7C3AED" style={{ color: '#7C3AED' }} />
            </motion.div>
            <span style={{ color: '#7C3AED' }}>
              {isPaused ? 'PAUSED' : 'GENERATING'}
            </span>
          </motion.div>
        )}
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2">
        {isRunning && !isPaused && (
          <button
            onClick={onPause}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(255, 214, 0, 0.1)',
              border: '1px solid rgba(255, 214, 0, 0.3)',
              color: '#FFD600',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Pause size={12} /> PAUSE
          </button>
        )}
        {isPaused && (
          <button
            onClick={onResume}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(57, 255, 20, 0.1)',
              border: '1px solid rgba(57, 255, 20, 0.3)',
              color: '#39FF14',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Play size={12} /> RESUME
          </button>
        )}
        <button
          onClick={onFinalize}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 hover:scale-105"
          style={{
            background: 'rgba(0, 229, 255, 0.1)',
            border: '1px solid rgba(0, 229, 255, 0.3)',
            color: '#00E5FF',
            fontFamily: 'var(--font-display)',
          }}
        >
          <Check size={12} /> FINALIZE
        </button>
      </div>
    </header>
  );
}
