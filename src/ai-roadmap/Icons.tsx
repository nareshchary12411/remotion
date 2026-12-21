import React from 'react';

/** Tiny stroke icon set (no emoji / no font dependency). viewBox 48x48. */
export const Icon: React.FC<{n: string; size?: number; color?: string; fill?: string; sw?: number}> = ({n, size = 80, color = '#3B5BFF', fill = 'none', sw = 4}) => {
  const p = {fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  let body: React.ReactNode = null;
  switch (n) {
    case 'chat': body = <path {...p} fill={fill} d="M8 10h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-10 8v-8H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" />; break;
    case 'code': body = <g {...p}><polyline points="16,14 6,24 16,34" /><polyline points="32,14 42,24 32,34" /><line x1="28" y1="10" x2="20" y2="38" /></g>; break;
    case 'search': body = <g {...p}><circle cx="20" cy="20" r="13" fill={fill} /><line x1="30" y1="30" x2="43" y2="43" /></g>; break;
    case 'image': body = <g {...p}><rect x="5" y="8" width="38" height="32" rx="5" fill={fill} /><circle cx="16" cy="19" r="4" /><path d="M5 36l12-12 8 8 6-6 12 12" /></g>; break;
    case 'gear': body = <g {...p}><circle cx="24" cy="24" r="15" strokeWidth={sw * 2.2} strokeDasharray="7 6.5" /><circle cx="24" cy="24" r="9" fill={fill} /></g>; break;
    case 'calendar': body = <g {...p}><rect x="6" y="10" width="36" height="32" rx="5" fill={fill} /><line x1="6" y1="21" x2="42" y2="21" /><line x1="16" y1="5" x2="16" y2="14" /><line x1="32" y1="5" x2="32" y2="14" /></g>; break;
    case 'mail': body = <g {...p}><rect x="4" y="10" width="40" height="28" rx="5" fill={fill} /><polyline points="5,12 24,28 43,12" /></g>; break;
    case 'shield': body = <g {...p}><path d="M24 4l16 6v12c0 12-8 19-16 22C16 41 8 34 8 22V10z" fill={fill} /><polyline points="16,24 22,30 33,18" /></g>; break;
    case 'db': body = <g {...p}><path d="M8 12c0-4 7-7 16-7s16 3 16 7v24c0 4-7 7-16 7s-16-3-16-7z" fill={fill} /><path d="M8 12c0 4 7 7 16 7s16-3 16-7" /><path d="M8 24c0 4 7 7 16 7s16-3 16-7" /></g>; break;
    case 'cloud': body = <path {...p} fill={fill} d="M14 38a10 10 0 0 1-1-19.9A14 14 0 0 1 40 22a8 8 0 0 1-1 16z" />; break;
    case 'rocket': body = <g {...p}><path d="M24 4c8 6 11 16 8 28l-8 6-8-6C13 20 16 10 24 4z" fill={fill} /><circle cx="24" cy="18" r="4" /><path d="M16 30l-8 6 2-10M32 30l8 6-2-10" /></g>; break;
    case 'doc': body = <g {...p}><rect x="9" y="4" width="30" height="40" rx="5" fill={fill} /><line x1="16" y1="16" x2="32" y2="16" /><line x1="16" y1="24" x2="32" y2="24" /><line x1="16" y1="32" x2="26" y2="32" /></g>; break;
    case 'heart': body = <path {...p} fill={fill} d="M24 42S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 24-18 24z" />; break;
    case 'crown': body = <path {...p} fill={fill} d="M6 36L4 14l11 9 9-15 9 15 11-9-2 22z" />; break;
    case 'refresh': body = <g {...p}><path d="M40 24a16 16 0 1 1-5-11.5" /><polyline points="36,4 36,14 26,14" /></g>; break;
    case 'robot': body = <g {...p}><rect x="8" y="14" width="32" height="26" rx="9" fill={fill} /><line x1="24" y1="14" x2="24" y2="6" /><circle cx="24" cy="5" r="2.5" fill={color} /><circle cx="17" cy="26" r="3.5" fill={color} /><circle cx="31" cy="26" r="3.5" fill={color} /><line x1="18" y1="34" x2="30" y2="34" /></g>; break;
    case 'check': body = <polyline {...p} points="10,26 20,36 38,13" />; break;
    case 'trash': body = <g {...p}><path d="M8 12h32M18 12V7h12v5M12 12l2 30h20l2-30" fill={fill} /><line x1="20" y1="20" x2="20" y2="35" /><line x1="28" y1="20" x2="28" y2="35" /></g>; break;
    case 'ruler': body = <g {...p}><rect x="3" y="15" width="42" height="18" rx="4" fill={fill} /><line x1="11" y1="15" x2="11" y2="22" /><line x1="19" y1="15" x2="19" y2="25" /><line x1="27" y1="15" x2="27" y2="22" /><line x1="35" y1="15" x2="35" y2="25" /></g>; break;
    case 'play': body = <polygon {...p} fill={fill} points="14,8 40,24 14,40" />; break;
    case 'branch': body = <g {...p}><circle cx="12" cy="10" r="5" /><circle cx="12" cy="38" r="5" /><circle cx="36" cy="18" r="5" /><line x1="12" y1="15" x2="12" y2="33" /><path d="M36 23c0 8-24 4-24 10" /></g>; break;
    case 'tool': body = <g {...p}><path d="M30 6a10 10 0 0 0-9 14L5 36a4 4 0 0 0 7 7l16-16a10 10 0 0 0 14-9l-7 5-6-2-2-6z" fill={fill} /></g>; break;
    case 'plan': body = <g {...p}><rect x="5" y="5" width="14" height="10" rx="3" /><rect x="29" y="19" width="14" height="10" rx="3" /><rect x="5" y="33" width="14" height="10" rx="3" /><path d="M19 10h6a5 5 0 0 1 5 5v4M29 24h-6a5 5 0 0 0-5 5v4" /></g>; break;
    default: body = null;
  }
  return <svg width={size} height={size} viewBox="0 0 48 48">{body}</svg>;
};
