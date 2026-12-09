// The three workers and keyboard share one vertical dock in the physical right gutter.
// Layout is viewport-relative and depends on the actual content edge, not page direction.
export function dockLayout(width, height, bounds) {
  const right = Number.isFinite(bounds?.right) ? bounds.right : width - (width < 768 ? 48 : 120);
  const gutter = Math.max(0, width - right);
  const compact = gutter < 100 || height < 420;
  const keyboardWidth = compact ? 36 : 86;
  const keyboardHeight = compact ? 24 : 36;
  const cursorWidth = compact ? 17 : 23;
  const spacing = compact ? 30 : 43;
  const stackHeight = spacing * 3 + keyboardHeight;
  const center = Math.min(width - keyboardWidth / 2 - 4, Math.max(right + keyboardWidth / 2 + 4, right + gutter / 2));
  const top = Math.max(8, Math.min(height - stackHeight - 8, (height - stackHeight) / 2));
  return {
    compact,
    cursors: Array.from({ length: 3 }, (_, i) => ({ x: Math.round(center - cursorWidth / 2 + 3), y: Math.round(top + i * spacing + 2), compact })),
    keyboard: { x: Math.round(center - keyboardWidth / 2), y: Math.round(top + spacing * 3), width: keyboardWidth, height: keyboardHeight }
  };
}
export function parkingPoint(index, width, height, bounds) {
  return dockLayout(width, height, bounds).cursors[index];
}
export function interpolate(from, to, progress) {
  const p = Math.max(0, Math.min(1, progress));
  const t = 1 - (1 - p) ** 3;
  return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
}
