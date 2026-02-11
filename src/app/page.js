'use client';
import { useState } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { EventType } from '@/lib/events';
import Header from '@/components/Header';
import Timeline from '@/components/Timeline';
import SceneViewer from '@/components/SceneViewer';
import DirectorControls from '@/components/DirectorControls';
import AgentStream from '@/components/AgentStream';

/**
 * Anime Director Studio V3 — Master Page
 * 5-panel layout: Header (72px), Timeline (240px left), Scene Viewer (center),
 * Director Controls (240px right), Agent Stream (96px bottom)
 */
export default function StudioPage() {
  const {
    isConnected,
    agentStatuses,
    studioState,
    streamEvents,
    error,
    sendEvent,
    clearStream,
  } = useWebSocket();

  const [isPaused, setIsPaused] = useState(false);
  const isRunning = studioState?.status === 'running' ||
    Object.values(agentStatuses).some(s => s === 'active');

  const handlePause = () => {
    sendEvent(EventType.PAUSE);
    setIsPaused(true);
  };

  const handleResume = () => {
    sendEvent(EventType.RESUME);
    setIsPaused(false);
  };

  const handleFinalize = () => {
    sendEvent(EventType.FINALIZE);
    setIsPaused(false);
  };

  const handleSendEvent = (type, payload) => {
    clearStream();
    sendEvent(type, payload);
    setIsPaused(false);
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden" style={{ background: 'var(--background)' }}>
      {/* Error Banner */}
      {error && (
        <div
          className="px-4 py-2 text-xs text-center"
          style={{
            background: 'rgba(255, 0, 110, 0.1)',
            borderBottom: '1px solid rgba(255, 0, 110, 0.3)',
            color: '#FF006E',
            fontFamily: 'var(--font-display)',
          }}
        >
          ⚠ {error}
        </div>
      )}

      {/* Header — 72px */}
      <Header
        isConnected={isConnected}
        isRunning={isRunning}
        isPaused={isPaused}
        onPause={handlePause}
        onResume={handleResume}
        onFinalize={handleFinalize}
      />

      {/* Main Content — fills remaining height */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Timeline (240px) */}
        <Timeline studioState={studioState || {}} />

        {/* Center: Scene Viewer */}
        <SceneViewer
          studioState={studioState || {}}
          streamEvents={streamEvents}
        />

        {/* Right: Director Controls (240px) */}
        <DirectorControls
          studioState={studioState}
          isConnected={isConnected}
          isRunning={isRunning}
          onSendEvent={handleSendEvent}
        />
      </div>

      {/* Bottom: Agent Stream (96px) */}
      <AgentStream
        agentStatuses={agentStatuses}
        streamEvents={streamEvents}
      />
    </div>
  );
}
