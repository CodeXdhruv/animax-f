'use client';
import * as icons from 'lucide-react';

/**
 * LucideIcon — renders a Lucide icon by name string.
 * Allows constants.js to store icon names as strings.
 */
export default function LucideIcon({ name, size = 16, className = '', style = {}, ...props }) {
  const Icon = icons[name];
  if (!Icon) {
    // Fallback to a dot if icon name doesn't exist
    return <span className={className} style={{ fontSize: size, ...style }}>●</span>;
  }
  return <Icon size={size} className={className} style={style} {...props} />;
}
