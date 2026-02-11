'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, LayoutGrid, Camera, Palette, BookOpen, Star, AlertTriangle, Eye } from 'lucide-react';
import MangaReader from './MangaReader';

/**
 * SceneViewer — central panel with 5 tabs: Script, Storyboard, Camera, Visual, Manga.
 */

const TABS = [
  { id: 'script', label: 'SCRIPT', icon: PenTool },
  { id: 'storyboard', label: 'STORYBOARD', icon: LayoutGrid },
  { id: 'camera', label: 'CAMERA', icon: Camera },
  { id: 'visual', label: 'VISUAL', icon: Palette },
  { id: 'manga', label: 'MANGA', icon: BookOpen },
];

export default function SceneViewer({ studioState }) {
  const [activeTab, setActiveTab] = useState('script');
  const scriptEndRef = useRef(null);
  const script = studioState?.script_chunks || [];
  const storyboard = studioState?.storyboard || [];
  const camera = studioState?.camera_plan || [];
  const visual = studioState?.visual_style || {};
  const criticFeedback = studioState?.critic_feedback || '';
  const criticScore = studioState?.score || 0;
  const mangaPages = studioState?.manga_pages || [];
  const mangaStyle = studioState?.manga_style || 'shonen';

  useEffect(() => {
    if (activeTab === 'script') {
      scriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [script, activeTab]);

  const isEmpty = script.length === 0 && storyboard.length === 0 &&
    camera.length === 0 && Object.keys(visual).length === 0 && mangaPages.length === 0;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 pt-3 pb-2">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                fontFamily: 'var(--font-display)',
                background: isActive ? 'rgba(124, 58, 237, 0.2)' : 'transparent',
                border: isActive ? '1px solid rgba(124, 58, 237, 0.4)' : '1px solid transparent',
                color: isActive ? '#7C3AED' : 'var(--color-text-dim)',
              }}
            >
              <Icon size={12} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Eye size={48} style={{ color: 'rgba(124, 58, 237, 0.3)' }} />
            </motion.div>
            <h3
              className="text-sm font-bold mt-4 tracking-wider text-gradient"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ANIME DIRECTOR STUDIO
            </h3>
            <p className="text-xs mt-2" style={{ color: 'var(--color-text-dim)' }}>
              Enter your vision in the Director Controls panel<br />to begin production.
            </p>
            <div className="flex gap-2 mt-4">
              {TABS.map(tab => {
                const Icon = tab.icon;
                return (
                  <span
                    key={tab.id}
                    className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full"
                    style={{
                      background: 'rgba(124, 58, 237, 0.1)',
                      border: '1px solid rgba(124, 58, 237, 0.2)',
                      color: 'var(--color-text-dim)',
                    }}
                  >
                    <Icon size={10} /> {tab.label.charAt(0) + tab.label.slice(1).toLowerCase()}
                  </span>
                );
              })}
            </div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'script' && <ScriptView chunks={script} endRef={scriptEndRef} />}
              {activeTab === 'storyboard' && <StoryboardView beats={storyboard} />}
              {activeTab === 'camera' && <CameraView shots={camera} />}
              {activeTab === 'visual' && <VisualView style={visual} />}
              {activeTab === 'manga' && <MangaReader pages={mangaPages} style={mangaStyle} />}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Critic Feedback - shown on all tabs when available */}
        {criticFeedback && (
          <motion.div
            className="mt-4 p-4 rounded-lg"
            style={{
              background: 'rgba(234, 179, 8, 0.06)',
              border: '1px solid rgba(234, 179, 8, 0.2)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Star size={14} style={{ color: '#EAB308' }} />
              <span
                className="text-xs font-bold tracking-wider"
                style={{ color: '#EAB308', fontFamily: 'var(--font-display)' }}
              >
                CRITIC FEEDBACK
              </span>
              {criticScore > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full ml-auto"
                  style={{
                    background: criticScore >= 70 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: criticScore >= 70 ? '#10B981' : '#EF4444',
                  }}
                >
                  {criticScore}/100
                </span>
              )}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-mid)' }}>
              {criticFeedback}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* --- Sub Views --- */

function ScriptView({ chunks, endRef }) {
  if (chunks.length === 0) {
    return <p className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Awaiting script...</p>;
  }
  return (
    <div className="space-y-3">
      {chunks.map((chunk, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          {chunk.chunk_type === 'narration' ? (
            <p className="text-xs italic leading-relaxed px-4 py-2 rounded-md"
              style={{ color: 'var(--color-text-mid)', background: 'rgba(124, 58, 237, 0.05)' }}>
              {chunk.content}
            </p>
          ) : chunk.chunk_type === 'action' ? (
            <p className="text-[10px] uppercase tracking-wider py-1 px-4"
              style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-display)' }}>
              {chunk.content}
            </p>
          ) : (
            <div className="flex gap-3 px-4">
              <span className="text-xs font-bold shrink-0" style={{ color: '#7C3AED', fontFamily: 'var(--font-display)' }}>
                {chunk.character}
              </span>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-foreground)' }}>
                {chunk.content}
              </p>
            </div>
          )}
        </motion.div>
      ))}
      <div ref={endRef} />
    </div>
  );
}

function StoryboardView({ beats }) {
  if (beats.length === 0) {
    return <p className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Awaiting storyboard...</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-3">
      {beats.map((beat, i) => (
        <motion.div
          key={beat.beat_id || i}
          className="p-3 rounded-lg"
          style={{
            background: 'rgba(15, 15, 25, 0.6)',
            border: '1px solid rgba(249, 115, 22, 0.15)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08 }}
        >
          <div className="flex items-center gap-1 mb-2">
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(249, 115, 22, 0.2)', color: '#F97316', fontFamily: 'var(--font-display)' }}>
              {beat.beat_id}
            </span>
          </div>
          <p className="text-xs leading-snug mb-1" style={{ color: 'var(--color-foreground)' }}>
            {beat.panel_description}
          </p>
          <p className="text-[10px] italic" style={{ color: 'var(--color-text-dim)' }}>
            {beat.action}
          </p>
          {beat.dialogue_hint && (
            <p className="text-[10px] mt-2 pt-1" style={{ color: '#7C3AED', borderTop: '1px solid rgba(124, 58, 237, 0.1)' }}>
              &ldquo;{beat.dialogue_hint}&rdquo;
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function CameraView({ shots }) {
  if (shots.length === 0) {
    return <p className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Awaiting camera plan...</p>;
  }
  return (
    <div className="space-y-2">
      {shots.map((shot, i) => (
        <motion.div
          key={shot.shot_id || i}
          className="flex items-center gap-3 p-3 rounded-lg"
          style={{
            background: 'rgba(15, 15, 25, 0.6)',
            border: '1px solid rgba(14, 165, 233, 0.12)',
          }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
        >
          <Camera size={14} style={{ color: '#0EA5E9' }} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0EA5E9', fontFamily: 'var(--font-display)' }}>
                {shot.shot_id}
              </span>
              <span className="text-[10px] uppercase"
                style={{ color: 'var(--color-neon-cyan)', fontFamily: 'var(--font-display)' }}>
                {shot.shot_type}
              </span>
              <span className="text-[10px]"
                style={{ color: 'var(--color-text-dim)' }}>
                {shot.movement}
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-mid)' }}>
              {shot.focus}
            </p>
          </div>
          <span className="text-[10px] shrink-0 px-2 py-0.5 rounded"
            style={{
              background: 'rgba(124, 58, 237, 0.1)',
              color: '#7C3AED',
              fontFamily: 'var(--font-display)',
            }}>
            {shot.transition}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function VisualView({ style }) {
  if (!style || Object.keys(style).length === 0) {
    return <p className="text-xs" style={{ color: 'var(--color-text-dim)' }}>Awaiting visual direction...</p>;
  }
  const palette = style.color_palette || [];
  return (
    <div className="space-y-4">
      {style.art_style && (
        <div>
          <span className="flex items-center gap-1 text-[10px] font-semibold tracking-wider mb-2"
            style={{ color: '#EC4899', fontFamily: 'var(--font-display)' }}>
            <Palette size={10} /> ART STYLE
          </span>
          <p className="text-xs" style={{ color: 'var(--color-foreground)' }}>{style.art_style}</p>
        </div>
      )}

      {palette.length > 0 && (
        <div>
          <span className="text-[10px] font-semibold tracking-wider mb-2 block"
            style={{ color: '#EC4899', fontFamily: 'var(--font-display)' }}>
            COLOR PALETTE
          </span>
          <div className="flex gap-2">
            {palette.map((color, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-md border"
                  style={{ background: color, borderColor: 'rgba(124, 58, 237, 0.2)' }} />
                <span className="text-[9px]" style={{ color: 'var(--color-text-dim)' }}>{color}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {style.lighting && (
        <div>
          <span className="text-[10px] font-semibold tracking-wider mb-1 block"
            style={{ color: '#EC4899', fontFamily: 'var(--font-display)' }}>
            LIGHTING
          </span>
          <p className="text-xs" style={{ color: 'var(--color-text-mid)' }}>{style.lighting}</p>
        </div>
      )}

      {style.influences && (
        <div>
          <span className="text-[10px] font-semibold tracking-wider mb-1 block"
            style={{ color: '#EC4899', fontFamily: 'var(--font-display)' }}>
            INFLUENCES
          </span>
          <p className="text-xs" style={{ color: 'var(--color-text-mid)' }}>{style.influences}</p>
        </div>
      )}

      {style.special_effects && (
        <div>
          <span className="text-[10px] font-semibold tracking-wider mb-1 block"
            style={{ color: '#EC4899', fontFamily: 'var(--font-display)' }}>
            SPECIAL EFFECTS
          </span>
          <p className="text-xs" style={{ color: 'var(--color-text-mid)' }}>{style.special_effects}</p>
        </div>
      )}
    </div>
  );
}
