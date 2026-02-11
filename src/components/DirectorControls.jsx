'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, OctagonX, Globe, Users, Scroll, BookOpen } from 'lucide-react';
import LucideIcon from './LucideIcon';
import { QUICK_ACTIONS, MANGA_STYLES } from '@/lib/constants';
import { EventType } from '@/lib/events';

/**
 * DirectorControls — right sidebar (240px), prompt input + quick actions.
 */
export default function DirectorControls({
  onSendEvent,
  isRunning,
  studioState,
}) {
  const [prompt, setPrompt] = useState('');
  const [mangaStyle, setMangaStyle] = useState('shonen');
  const characters = studioState?.characters || [];
  const universe = studioState?.universe || {};

  const handleSubmit = () => {
    if (!prompt.trim()) return;
    // Send START_GENERATION with prompt and selected manga style
    onSendEvent(EventType.START_GENERATION, { 
      prompt: prompt.trim(), 
      manga_style: mangaStyle 
    });
    setPrompt('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleQuickAction = (action) => {
    const prompts = {
      new_episode: 'Continue the story — write the next episode in the arc.',
      add_character: 'Introduce a new character that challenges the protagonist.',
      change_style: 'Shift the art style to something more experimental and surreal.',
      plot_twist: 'Add a dramatic plot twist nobody would expect.',
      battle_scene: 'Write an intense, cinematic battle sequence.',
      emotional_beat: 'Create a quiet emotional scene that reveals character depth.',
    };
    setPrompt(prompts[action] || `Execute: ${action}`);
  };

  return (
    <aside
      className="w-[240px] h-full overflow-y-auto flex flex-col gap-4 p-4 glass-panel"
      style={{ borderLeft: '1px solid rgba(124, 58, 237, 0.15)' }}
    >
      {/* Director Input */}
      <div>
        <h2
          className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-display)' }}
        >
          <Send size={12} /> DIRECTOR
        </h2>
        <div className="flex items-center gap-2 mb-2">
          <BookOpen size={10} style={{ color: '#8B5CF6' }} />
          <span className="text-[9px] font-semibold tracking-wider text-dim">MANGA STYLE</span>
          <select
            value={mangaStyle}
            onChange={(e) => setMangaStyle(e.target.value)}
            className="flex-1 bg-black/40 border border-purple-500/20 rounded px-2 py-1 text-[10px] outline-none focus:border-purple-500/50"
            style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-display)' }}
          >
            {MANGA_STYLES.map(s => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your anime vision..."
          rows={4}
          className="w-full p-3 rounded-lg text-xs resize-none outline-none transition-all duration-200 focus:ring-1"
          style={{
            background: 'rgba(15, 15, 25, 0.8)',
            border: '1px solid rgba(124, 58, 237, 0.2)',
            color: 'var(--color-foreground)',
            fontFamily: 'var(--font-display)',
          }}
        />
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || isRunning}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold tracking-wider transition-all duration-200 hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100"
            style={{
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.4), rgba(0, 229, 255, 0.3))',
              border: '1px solid rgba(124, 58, 237, 0.4)',
              color: '#E8E8F0',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Send size={12} /> DIRECT
          </button>
          {isRunning && (
            <button
              onClick={() => onSendEvent(EventType.USER_INTERRUPT)}
              className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-bold transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(244, 63, 94, 0.15)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                color: '#F43F5E',
                fontFamily: 'var(--font-display)',
              }}
            >
              <OctagonX size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3
          className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-2"
          style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}
        >
          QUICK ACTIONS
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {QUICK_ACTIONS.map(qa => (
            <motion.button
              key={qa.action}
              onClick={() => handleQuickAction(qa.action)}
              className="flex items-center gap-1.5 px-2 py-2 rounded-md text-[10px] text-left transition-all duration-200"
              style={{
                background: 'rgba(15, 15, 25, 0.6)',
                border: '1px solid rgba(124, 58, 237, 0.1)',
                color: 'var(--color-text-mid)',
                fontFamily: 'var(--font-display)',
              }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(124, 58, 237, 0.35)' }}
            >
              <LucideIcon name={qa.icon} size={11} />
              {qa.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Characters */}
      {characters.length > 0 && (
        <div>
          <h3
            className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.15em] uppercase mb-2"
            style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}
          >
            <Users size={10} /> CHARACTERS
          </h3>
          <div className="space-y-1.5">
            {characters.slice(0, 6).map((char, i) => (
              <div
                key={char.name || i}
                className="flex items-center gap-2 p-2 rounded-md"
                style={{
                  background: 'rgba(15, 15, 25, 0.5)',
                  border: '1px solid rgba(59, 130, 246, 0.1)',
                }}
              >
                <Users size={11} style={{ color: '#3B82F6' }} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: 'var(--color-foreground)' }}>
                    {char.name}
                  </p>
                  <span className="text-[9px]" style={{ color: 'var(--color-text-dim)' }}>
                    {char.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Universe Overview */}
      {universe.world_name && (
        <div>
          <h3
            className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.15em] uppercase mb-2"
            style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}
          >
            <Globe size={10} /> UNIVERSE
          </h3>
          <div className="p-3 rounded-lg space-y-1"
            style={{ background: 'rgba(15, 15, 25, 0.5)', border: '1px solid rgba(124, 58, 237, 0.1)' }}>
            <p className="text-xs font-medium" style={{ color: 'var(--color-foreground)' }}>
              {universe.world_name}
            </p>
            {universe.genre && (
              <p className="text-[10px]" style={{ color: 'var(--color-text-dim)' }}>
                {universe.genre} · {universe.tone}
              </p>
            )}
            {universe.themes && (
              <div className="flex flex-wrap gap-1 mt-1">
                {universe.themes.slice(0, 4).map((t, i) => (
                  <span key={i} className="text-[9px] px-1.5 py-0.5 rounded"
                    style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--color-text-mid)' }}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
