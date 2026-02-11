'use client';
import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import AgentBadge from './AgentBadge';
import { AGENTS, getAgent } from '@/lib/constants';

/**
 * AgentStream — bottom bar (96px) showing agent pipeline + live event log.
 */
export default function AgentStream({ agentStatuses, streamEvents }) {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollLeft = logRef.current.scrollWidth;
    }
  }, [streamEvents]);

  return (
    <div
      className="h-[96px] flex items-center gap-4 px-4 glass-panel"
      style={{ borderTop: '1px solid rgba(124, 58, 237, 0.15)' }}
    >
      {/* Agent Pipeline */}
      <div className="flex items-center gap-2 shrink-0">
        {AGENTS.map(agent => (
          <AgentBadge
            key={agent.id}
            agentId={agent.id}
            status={agentStatuses[agent.id] || 'idle'}
          />
        ))}
      </div>

      {/* Divider */}
      <div className="w-px h-12 shrink-0" style={{ background: 'rgba(124, 58, 237, 0.15)' }} />

      {/* Live Log */}
      <div className="flex-1 min-w-0 overflow-hidden">
        <div className="flex items-center gap-1 mb-1">
          <Activity size={10} style={{ color: 'var(--color-neon-cyan)' }} />
          <span className="text-[9px] tracking-wider"
            style={{ color: 'var(--color-text-dim)', fontFamily: 'var(--font-display)' }}>
            LIVE
          </span>
        </div>
        <div
          ref={logRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide"
          style={{ scrollBehavior: 'smooth' }}
        >
          {streamEvents.length === 0 ? (
            <span className="text-[10px] whitespace-nowrap" style={{ color: 'var(--color-text-dim)' }}>
              Waiting for events...
            </span>
          ) : (
            streamEvents.slice(-20).map((evt, i) => {
              const agent = getAgent(evt.agent);
              return (
                <motion.span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded whitespace-nowrap shrink-0"
                  style={{
                    background: `${agent.color}12`,
                    border: `1px solid ${agent.color}30`,
                    color: agent.color,
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {agent.name}: {evt.status || evt.type || ''}
                </motion.span>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
