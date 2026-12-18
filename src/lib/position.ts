import type { WidgetPosition } from '../types/widget';

const isTop = (p?: WidgetPosition) => p === 'top-right' || p === 'top-left';
const isLeft = (p?: WidgetPosition) => p === 'bottom-left' || p === 'top-left';

// Launcher button corner.
export const buttonPositionClasses = (p?: WidgetPosition) =>
  `${isTop(p) ? 'top-6' : 'bottom-6'} ${isLeft(p) ? 'left-6' : 'right-6'}`;

// Chat window: beside the launcher, opening away from the screen edge.
export const windowPositionClasses = (p?: WidgetPosition) =>
  `${isTop(p) ? 'top-24' : 'bottom-24'} ${isLeft(p) ? 'left-6' : 'right-6'}`;
