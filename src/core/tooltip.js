/**
 * Computes fixed viewport coordinates for a ribbon ScreenTip below an anchor element.
 */
export function getTooltipPosition(anchorEl, tooltipWidth = 210, offset = 6) {
  const rect = anchorEl.getBoundingClientRect();
  const maxLeft = Math.max(8, window.innerWidth - tooltipWidth - 8);
  const left = Math.min(Math.max(8, rect.left), maxLeft);
  const top = rect.bottom + offset;
  return { left, top };
}

/**
 * Creates a lightweight ScreenTip controller for non-React DOM usage.
 */
export function createTooltipController() {
  let tooltipEl = null;

  function ensureElement() {
    if (!tooltipEl) {
      tooltipEl = document.createElement('div');
      tooltipEl.className = 'ribbon-tooltip';
      tooltipEl.setAttribute('role', 'tooltip');
      tooltipEl.style.display = 'none';
      document.body.appendChild(tooltipEl);
    }
    return tooltipEl;
  }

  function show(anchorEl, html) {
    if (!html || !html.trim()) {
      hide();
      return;
    }
    const el = ensureElement();
    el.innerHTML = html;
    el.style.display = 'block';
    const { left, top } = getTooltipPosition(anchorEl);
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }

  function hide() {
    if (tooltipEl) {
      tooltipEl.style.display = 'none';
    }
  }

  function destroy() {
    if (tooltipEl) {
      tooltipEl.remove();
      tooltipEl = null;
    }
  }

  return { show, hide, destroy };
}
