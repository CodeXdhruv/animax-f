'use client';
import { motion } from 'framer-motion';
import LucideIcon from './LucideIcon';
import { getAgent } from '@/lib/constants';

/**
 * AgentBadge — individual agent status indicator in the pipeline.
 * States: idle (dim), active (pulsing neon), complete (checkmark)
 */
export default function AgentBadge({ agentId, status }) {
  const agent = getAgent(agentId);
  const isActive = status === 'active';
  const isComplete = status === 'complete';

  return (
    <motion.div
      className="flex flex-col items-center gap-1 min-w-[72px]"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative w-10 h-10 rounded-lg flex items-center justify-center border"
        style={{
          borderColor: isActive ? agent.color : isComplete ? agent.color : 'rgba(124, 58, 237, 0.15)',
          background: isActive
            ? `rgba(${hexToRgb(agent.color)}, 0.2)`
            : isComplete
              ? `rgba(${hexToRgb(agent.color)}, 0.1)`
              : 'rgba(15, 15, 25, 0.6)',
        }}
        animate={isActive ? {
          boxShadow: [
            `0 0 8px ${agent.color}40, 0 0 20px ${agent.color}20`,
            `0 0 16px ${agent.color}60, 0 0 40px ${agent.color}30`,
            `0 0 8px ${agent.color}40, 0 0 20px ${agent.color}20`,
          ],
        } : {}}
        transition={isActive ? { duration: 1.5, repeat: Infinity } : {}}
      >
        {isComplete ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <LucideIcon name="Check" size={16} style={{ color: agent.color }} />
          </motion.div>
        ) : (
          <LucideIcon
            name={agent.icon}
            size={16}
            style={{ color: isActive ? agent.color : 'rgba(232, 232, 240, 0.5)' }}
          />
        )}

        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-lg"
            style={{ border: `1px solid ${agent.color}` }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </motion.div>

      <span
        className="text-[10px] font-medium truncate max-w-[72px] text-center leading-tight"
        style={{
          color: isActive ? agent.color : isComplete ? agent.color : 'rgba(232, 232, 240, 0.4)',
          fontFamily: 'var(--font-display)',
        }}
      >
        {agent.name}
      </span>
    </motion.div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '124, 58, 237';
}
