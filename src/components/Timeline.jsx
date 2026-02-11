'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Film, MapPin, Sparkles } from 'lucide-react';

/**
 * Timeline — left sidebar (240px) showing episodes and scenes.
 */
export default function Timeline({ studioState }) {
  const episodes = studioState?.episodes || [];
  const scenes = studioState?.scenes || [];
  const universe = studioState?.universe || {};

  return (
    <aside
      className="w-[240px] h-full overflow-y-auto glass-panel p-4 flex flex-col gap-4"
      style={{ borderRight: '1px solid rgba(124, 58, 237, 0.15)' }}
    >
      {/* Universe Header */}
      <div className="mb-2">
        <h2
          className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase mb-2"
          style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-display)' }}
        >
          <Radio size={12} /> TIMELINE
        </h2>
        {universe.world_name && (
          <motion.div
            className="p-3 rounded-lg"
            style={{
              background: 'rgba(124, 58, 237, 0.08)',
              border: '1px solid rgba(124, 58, 237, 0.2)',
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm font-bold text-gradient">{universe.world_name}</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-dim)' }}>
              {universe.genre} · {universe.tone}
            </p>
          </motion.div>
        )}
      </div>

      {/* Episodes */}
      <div className="flex-1">
        <h3
          className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-3"
          style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}
        >
          EPISODES
        </h3>

        {episodes.length === 0 ? (
          <div
            className="text-xs text-center py-8 rounded-lg"
            style={{
              color: 'var(--color-text-dim)',
              background: 'rgba(124, 58, 237, 0.03)',
              border: '1px dashed rgba(124, 58, 237, 0.15)',
            }}
          >
            <Film size={28} className="mx-auto mb-2" style={{ color: 'rgba(124, 58, 237, 0.3)' }} />
            No episodes yet.<br />Direct to begin.
          </div>
        ) : (
          <AnimatePresence>
            {episodes.map((ep, i) => (
              <motion.div
                key={ep.number || i}
                className="mb-2 p-3 rounded-lg cursor-pointer transition-all duration-200 glass-panel-hover"
                style={{
                  background: 'rgba(15, 15, 25, 0.6)',
                  border: '1px solid rgba(124, 58, 237, 0.1)',
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                    style={{
                      background: 'rgba(124, 58, 237, 0.2)',
                      color: '#7C3AED',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    EP{ep.number || i + 1}
                  </span>
                  <span
                    className="text-[9px] uppercase"
                    style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-display)' }}
                  >
                    {ep.arc}
                  </span>
                </div>
                <p className="text-xs font-medium" style={{ color: 'var(--color-foreground)' }}>
                  {ep.title}
                </p>
                {ep.summary && (
                  <p className="text-[10px] mt-1 line-clamp-2" style={{ color: 'var(--color-text-dim)' }}>
                    {ep.summary}
                  </p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Active Scenes */}
      {scenes.length > 0 && (
        <div>
          <h3
            className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-2"
            style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}
          >
            ACTIVE SCENE
          </h3>
          {scenes.map((scene, i) => (
            <motion.div
              key={scene.scene_id || i}
              className="p-3 rounded-lg neon-glow-purple"
              style={{
                background: 'rgba(124, 58, 237, 0.1)',
                border: '1px solid rgba(124, 58, 237, 0.3)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-[10px] font-bold" style={{ color: '#7C3AED', fontFamily: 'var(--font-display)' }}>
                {scene.scene_id}
              </p>
              <p className="flex items-center gap-1 text-xs mt-1" style={{ color: 'var(--color-foreground)' }}>
                <MapPin size={10} /> {scene.location}
              </p>
              <p className="flex items-center gap-1 text-[10px] mt-1" style={{ color: 'var(--color-text-mid)' }}>
                <Sparkles size={10} /> {scene.mood}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </aside>
  );
}
