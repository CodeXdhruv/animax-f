'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, Maximize2, Minimize2 } from 'lucide-react';

/**
 * MangaReader — Production-grade manga panel viewer with:
 *   - CSS Grid panel layouts (standard-4, action-6, splash, dramatic-2)
 *   - AI-generated panel art from Gemini 2.5 Flash Image
 *   - Dialogue bubbles (speech, thought, shout, whisper)
 *   - Japanese SFX with Noto Serif JP
 *   - Narration boxes
 *   - Page navigation with transitions
 */

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

/** Resolve panel image URL — relative paths come from local Gemini-generated files */
function resolveImageUrl(url) {
  if (!url) return '';
  // Relative path like /panels/panel_abc.png → prepend backend origin
  if (url.startsWith('/panels/')) return `${BACKEND_URL}${url}`;
  // Already absolute (Pollinations fallback)
  return url;
}
export default function MangaReader({ pages = [], style = 'shonen' }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [direction, setDirection] = useState(0); // -1 = prev, 1 = next

  const goNext = useCallback(() => {
    if (currentPage < pages.length - 1) {
      setDirection(1);
      setCurrentPage(p => p + 1);
    }
  }, [currentPage, pages.length]);

  const goPrev = useCallback(() => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(p => p - 1);
    }
  }, [currentPage]);

  if (!pages || pages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          <BookOpen size={48} style={{ color: 'rgba(124, 58, 237, 0.3)' }} />
        </motion.div>
        <h3 className="text-sm font-bold mt-4 tracking-wider text-gradient"
          style={{ fontFamily: 'var(--font-display)' }}>
          MANGA STUDIO
        </h3>
        <p className="text-xs mt-2" style={{ color: 'var(--color-text-dim)' }}>
          Manga pages will appear here once<br />the pipeline completes.
        </p>
      </div>
    );
  }

  const page = pages[currentPage];
  const layoutClass = `manga-grid-${page.layout || 'standard-4'}`;
  const showScreentone = ['intense', 'dark', 'tense', 'dramatic'].includes(page.page_mood);

  return (
    <div className={`flex flex-col gap-3 ${isFullscreen ? 'fixed inset-0 z-50 bg-black/90 p-6' : ''}`}>
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen size={12} style={{ color: '#EC4899' }} />
          <span className="text-[10px] font-semibold tracking-[0.15em] uppercase"
            style={{ color: '#EC4899', fontFamily: 'var(--font-display)' }}>
            PAGE {page.page_number} OF {pages.length}
          </span>
          <span className="text-[9px] px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#EC4899', border: '1px solid rgba(236, 72, 153, 0.2)' }}>
            {style.toUpperCase()}
          </span>
          {page.page_mood && (
            <span className="text-[9px] px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--color-text-dim)' }}>
              {page.page_mood}
            </span>
          )}
        </div>
        <button onClick={() => setIsFullscreen(f => !f)} className="manga-nav-btn flex items-center gap-1.5 text-[10px]">
          {isFullscreen ? <Minimize2 size={10} /> : <Maximize2 size={10} />}
          {isFullscreen ? 'EXIT' : 'FULLSCREEN'}
        </button>
      </div>

      {/* Manga page */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          className={`manga-page ${isFullscreen ? 'flex-1' : ''}`}
          style={{ aspectRatio: isFullscreen ? undefined : '3 / 4', minHeight: isFullscreen ? 0 : 500 }}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.25 }}
        >
          <div className={layoutClass} style={{ height: '100%', position: 'relative', zIndex: 5 }}>
            {(page.panels || []).map((panel, i) => (
              <MangaPanel key={panel.panel_id || i} panel={panel} index={i} style={style} />
            ))}
          </div>

          {showScreentone && <div className="manga-screentone-dark" />}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      {pages.length > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button onClick={goPrev} disabled={currentPage <= 0} className="manga-nav-btn flex items-center gap-1.5">
            <ChevronLeft size={12} /> PREV
          </button>
          <div className="flex gap-1.5">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > currentPage ? 1 : -1); setCurrentPage(i); }}
                className="w-2 h-2 rounded-full transition-all duration-200"
                style={{
                  background: i === currentPage ? '#EC4899' : 'rgba(124, 58, 237, 0.25)',
                  boxShadow: i === currentPage ? '0 0 8px rgba(236, 72, 153, 0.4)' : 'none',
                }}
              />
            ))}
          </div>
          <button onClick={goNext} disabled={currentPage >= pages.length - 1} className="manga-nav-btn flex items-center gap-1.5">
            NEXT <ChevronRight size={12} />
          </button>
        </div>
      )}
    </div>
  );
}


/* ── Individual Panel ── */
function MangaPanel({ panel, index, style: mangaStyle }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const hasImage = panel.image_url && !imgError;
  const isAction = ['intense', 'action', 'dramatic', 'explosive'].includes(panel.emotion);

  return (
    <motion.div
      className="manga-panel"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
    >
      {/* Panel art */}
      {hasImage ? (
        <>
          {!imgLoaded && (
            <div className="manga-panel-loading" style={{ position: 'absolute', inset: 0 }} />
          )}
          <img
            src={resolveImageUrl(panel.image_url)}
            alt={panel.art_description}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.3s' }}
          />
        </>
      ) : (
        <div className="manga-panel-placeholder">
          {panel.art_description || 'Panel art generating...'}
        </div>
      )}

      {/* Speed lines for action panels */}
      {isAction && <div className="manga-speed-lines" />}

      {/* Screentone for moody panels */}
      {['dark', 'tense', 'sad', 'horror'].includes(panel.emotion) && (
        <div className="manga-screentone-light" />
      )}

      {/* SFX overlays */}
      {(panel.sfx || []).map((sfx, si) => (
        <div key={si} className={`manga-sfx manga-sfx-${sfx.style || 'large'}`}>
          {sfx.text_jp}
          {sfx.text_en && <span className="manga-sfx-en">{sfx.text_en}</span>}
        </div>
      ))}

      {/* Dialogue bubbles */}
      {(panel.dialogue || []).map((d, di) => {
        const posClass = `manga-pos-${(d.position || 'top-right').replace(/\s+/g, '-')}`;
        const bubbleClass = `manga-bubble-${d.bubble_type || 'speech'}`;
        return (
          <div key={di} className={`manga-bubble ${bubbleClass} ${posClass}`}>
            {d.speaker && (
              <span style={{ display: 'block', fontSize: 9, fontWeight: 700, marginBottom: 2, color: '#555' }}>
                {d.speaker}
              </span>
            )}
            {d.text}
          </div>
        );
      })}

      {/* Narration box */}
      {panel.narration && (
        <div className={`manga-narration ${index === 0 ? 'manga-narration-top' : 'manga-narration-bottom'}`}>
          {panel.narration}
        </div>
      )}
    </motion.div>
  );
}
