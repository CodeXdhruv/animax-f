/** Event type constants matching the backend */
export const EventType = {
  START_GENERATION: 'START_GENERATION',
  STREAM_CHUNK: 'STREAM_CHUNK',
  USER_INTERRUPT: 'USER_INTERRUPT',
  REPLAN: 'REPLAN',
  PAUSE: 'PAUSE',
  RESUME: 'RESUME',
  FINALIZE: 'FINALIZE',
  AGENT_STATUS: 'AGENT_STATUS',
  AGENT_OUTPUT: 'AGENT_OUTPUT',
  STATE_UPDATE: 'STATE_UPDATE',
  PANEL_ART_READY: 'PANEL_ART_READY',
  ERROR: 'ERROR',
  CONNECTED: 'CONNECTED',
};

/** Build a WebSocket event payload */
export function buildEvent(type, payload = {}) {
  return JSON.stringify({
    type,
    payload,
    timestamp: new Date().toISOString(),
  });
}

/** Parse a WebSocket event */
export function parseEvent(data) {
  try {
    return JSON.parse(data);
  } catch {
    return { type: 'ERROR', payload: { message: 'Invalid event data' } };
  }
}
