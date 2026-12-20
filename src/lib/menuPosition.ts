const GAP = 8;
const MARGIN = 12;
const TOP_BAR = 60;
const MIN_WIDTH = 280;
/** The PDF menu fully open, with its four files. */
const MENU_HEIGHT = 380;

export interface MenuPosition {
  left: number;
  width: number;
  maxHeight: number;
  top?: number;
  bottom?: number;
}

/**
 * Where a fixed menu opens: under its button, or above when it doesn't fit there and above has more
 * room. The hero's buttons stay pinned while the page scrolls, so scrolling can't uncover a cut menu.
 */
export function menuPosition(
  button: { left: number; top: number; bottom: number; width: number },
  viewport: { width: number; height: number },
): MenuPosition {
  const width = Math.min(Math.max(button.width, MIN_WIDTH), viewport.width - 2 * MARGIN);
  const left = Math.max(MARGIN, Math.min(button.left, viewport.width - width - MARGIN));
  const below = viewport.height - button.bottom - GAP - MARGIN;
  const above = button.top - TOP_BAR - GAP - MARGIN;
  return below < MENU_HEIGHT && above > below
    ? { left, width, maxHeight: above, bottom: viewport.height - button.top + GAP }
    : { left, width, maxHeight: below, top: button.bottom + GAP };
}
