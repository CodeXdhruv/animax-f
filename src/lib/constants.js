/**
 * Constants for Anime Director Studio V3
 * Agent definitions, quick actions, and UI config — using Lucide icon names.
 */

/* Connection URLs */
export const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000/ws';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const AGENTS = [
  { id: 'worldbuilder', name: 'World', color: '#A855F7', icon: 'Globe' },
  { id: 'season_planner', name: 'Season', color: '#F59E0B', icon: 'CalendarRange' },
  { id: 'character_evolution', name: 'Characters', color: '#3B82F6', icon: 'Users' },
  { id: 'script_writer', name: 'Script', color: '#10B981', icon: 'PenTool' },
  { id: 'art_style_director', name: 'Art Style', color: '#EC4899', icon: 'Palette' },
  { id: 'storyboard_planner', name: 'Storyboard', color: '#F97316', icon: 'LayoutGrid' },
  { id: 'camera_designer', name: 'Camera', color: '#0EA5E9', icon: 'Camera' },
  { id: 'manga_writer', name: 'Manga', color: '#8B5CF6', icon: 'BookOpen' },
  { id: 'sync_engine', name: 'Sync', color: '#6366F1', icon: 'RefreshCw' },
  { id: 'critic', name: 'Critic', color: '#EAB308', icon: 'Star' },
  { id: 'decision_router', name: 'Router', color: '#F43F5E', icon: 'GitBranch' },
];

export const QUICK_ACTIONS = [
  { action: 'new_episode', label: 'New Episode', icon: 'FilePlus' },
  { action: 'add_character', label: 'Add Character', icon: 'UserPlus' },
  { action: 'change_style', label: 'Change Style', icon: 'Paintbrush' },
  { action: 'plot_twist', label: 'Plot Twist', icon: 'Zap' },
  { action: 'battle_scene', label: 'Battle Scene', icon: 'Swords' },
  { action: 'emotional_beat', label: 'Emotional Beat', icon: 'Heart' },
];

export const MANGA_STYLES = [
  { id: 'shonen', label: 'Shonen (Action)', color: '#F97316' },
  { id: 'seinen', label: 'Seinen (Cinematic)', color: '#60A5FA' },
  { id: 'shojo', label: 'Shojo (Romance)', color: '#EC4899' },
  { id: 'mecha', label: 'Mecha (Sci-Fi)', color: '#0EA5E9' },
  { id: 'horror', label: 'Horror (Dark)', color: '#9CA3AF' },
  { id: 'isekai', label: 'Isekai (Fantasy)', color: '#A855F7' },
];

export function getAgent(agentId) {
  return AGENTS.find(a => a.id === agentId) || {
    id: agentId,
    name: agentId,
    color: '#7C3AED',
    icon: 'Bot',
  };
}
