'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { WS_URL } from '@/lib/constants';
import { parseEvent, buildEvent } from '@/lib/events';

/**
 * Custom WebSocket hook for real-time director mode.
 * Auto-reconnects with exponential backoff.
 */
export function useWebSocket() {
  const wsRef = useRef(null);
  const reconnectTimer = useRef(null);
  const reconnectAttempt = useRef(0);

  const [isConnected, setIsConnected] = useState(false);
  const [lastEvent, setLastEvent] = useState(null);
  const [agentStatuses, setAgentStatuses] = useState({});
  const [studioState, setStudioState] = useState(null);
  const [streamEvents, setStreamEvents] = useState([]);
  const [error, setError] = useState(null);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    try {
      const ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        setIsConnected(true);
        setError(null);
        reconnectAttempt.current = 0;
      };

      ws.onmessage = (evt) => {
        const event = parseEvent(evt.data);
        setLastEvent(event);

        switch (event.type) {
          case 'CONNECTED':
            break;

          case 'AGENT_STATUS':
            setAgentStatuses(prev => ({
              ...prev,
              [event.agent || event.payload?.agent]: event.status || event.payload?.status,
            }));
            setStreamEvents(prev => [...prev.slice(-50), {
              ...event,
              _ts: Date.now(),
            }]);
            break;

          case 'AGENT_OUTPUT':
            setStreamEvents(prev => [...prev.slice(-50), {
              ...event,
              _ts: Date.now(),
            }]);
            break;

          case 'STATE_UPDATE':
            setStudioState(event.payload);
            if (event.status === 'complete' || event.payload?.status === 'complete') {
              setAgentStatuses({});
            }
            break;

          case 'PANEL_ART_READY':
            // Progressive panel art loading — update specific panel's image_url
            setStudioState(prev => {
              if (!prev?.manga_pages) return prev;
              const { panel_id, image_url } = event.payload || {};
              if (!panel_id || !image_url) return prev;
              return {
                ...prev,
                manga_pages: prev.manga_pages.map(page => ({
                  ...page,
                  panels: (page.panels || []).map(panel =>
                    panel.panel_id === panel_id
                      ? { ...panel, image_url }
                      : panel
                  ),
                })),
              };
            });
            break;

          case 'ERROR':
            setError(event.payload?.message || 'Unknown error');
            setStreamEvents(prev => [...prev.slice(-50), {
              ...event,
              _ts: Date.now(),
            }]);
            break;

          default:
            setStreamEvents(prev => [...prev.slice(-50), {
              ...event,
              _ts: Date.now(),
            }]);
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        wsRef.current = null;
        // Exponential backoff reconnect
        const delay = Math.min(1000 * Math.pow(2, reconnectAttempt.current), 30000);
        reconnectAttempt.current += 1;
        reconnectTimer.current = setTimeout(connect, delay);
      };

      ws.onerror = () => {
        setError('WebSocket connection error');
      };

      wsRef.current = ws;
    } catch (err) {
      setError(`Failed to connect: ${err.message}`);
    }
  }, []);

  useEffect(() => {
    connect();
    return () => {
      if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
      if (wsRef.current) wsRef.current.close();
    };
  }, [connect]);

  const sendEvent = useCallback((type, payload = {}) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(buildEvent(type, payload));
    }
  }, []);

  const clearStream = useCallback(() => {
    setStreamEvents([]);
    setAgentStatuses({});
    setError(null);
  }, []);

  return {
    isConnected,
    lastEvent,
    agentStatuses,
    studioState,
    streamEvents,
    error,
    sendEvent,
    clearStream,
  };
}
