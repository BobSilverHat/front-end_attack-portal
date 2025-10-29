// Theme-aware chart styling helper
export function getChartStyles() {
  const root = document.documentElement;
  const computedStyle = getComputedStyle(root);
  
  return {
    grid: computedStyle.getPropertyValue('--chart-grid').trim() || '#1f2937',
    axis: computedStyle.getPropertyValue('--chart-axis').trim() || '#6b7280',
    tooltipBg: computedStyle.getPropertyValue('--chart-tooltip-bg').trim() || 'rgba(0, 0, 0, 0.9)',
    tooltipBorder: computedStyle.getPropertyValue('--chart-tooltip-border').trim() || 'rgba(124, 58, 237, 0.3)',
    tooltipLabel: computedStyle.getPropertyValue('--chart-tooltip-label').trim() || '#9ca3af',
  };
}

export function getTooltipStyle() {
  const styles = getChartStyles();
  return {
    background: styles.tooltipBg,
    border: `1px solid ${styles.tooltipBorder}`,
    borderRadius: '0',
    fontFamily: 'monospace',
    fontSize: '12px',
    backdropFilter: 'blur(10px)',
  };
}

export function getLabelStyle() {
  const styles = getChartStyles();
  return { color: styles.tooltipLabel };
}
