import type { BusinessModelCanvas, CanvasCardItem } from '../data/templates';

const PAGE_WIDTH = 2200;
const PAGE_PADDING = 48;
const GRID_GAP = 24;
const HEADER_HEIGHT = 132;
const FOOTER_HEIGHT = 44;
const MIN_TOP_ROW_HEIGHT = 760;
const MIN_BOTTOM_ROW_HEIGHT = 300;
const CARD_HEIGHT = 92;
const CARD_GAP = 10;
const BLOCK_PADDING = 18;
const BLOCK_HEADER_HEIGHT = 34;
const EMPTY_BLOCK_HEIGHT = 108;

const FONT_FAMILY = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', sans-serif";

const COLOR_MAP: Record<string, { fill: string; stroke: string; text: string }> = {
  teal: { fill: '#0f2f37', stroke: '#2dd4bf', text: '#99f6e4' },
  indigo: { fill: '#1d2348', stroke: '#818cf8', text: '#c7d2fe' },
  rose: { fill: '#3b1320', stroke: '#fb7185', text: '#fecdd3' },
  amber: { fill: '#3c2a10', stroke: '#fbbf24', text: '#fde68a' },
  purple: { fill: '#301743', stroke: '#c084fc', text: '#e9d5ff' },
  blue: { fill: '#132d4d', stroke: '#60a5fa', text: '#bfdbfe' },
  emerald: { fill: '#123327', stroke: '#34d399', text: '#a7f3d0' },
};

const PRIORITY_STYLES: Record<CanvasCardItem['priority'], { fill: string; stroke: string; text: string; label: string }> = {
  high: { fill: '#3f1220', stroke: '#fb7185', text: '#fecdd3', label: 'HIGH' },
  medium: { fill: '#3a2610', stroke: '#fbbf24', text: '#fde68a', label: 'MED' },
  low: { fill: '#10283c', stroke: '#60a5fa', text: '#bfdbfe', label: 'LOW' },
};

const BLOCKS: Array<{
  key: keyof BusinessModelCanvas['blocks'];
  label: string;
  accent: string;
  placement: 'full' | 'top-half' | 'bottom-half' | 'bottom-wide';
  column: number;
}> = [
  { key: 'kp', label: 'Key Partners (KP)', accent: '#2dd4bf', placement: 'full', column: 0 },
  { key: 'ka', label: 'Key Activities (KA)', accent: '#818cf8', placement: 'top-half', column: 1 },
  { key: 'kr', label: 'Key Resources (KR)', accent: '#fb7185', placement: 'bottom-half', column: 1 },
  { key: 'vp', label: 'Value Propositions (VP)', accent: '#a5b4fc', placement: 'full', column: 2 },
  { key: 'cr', label: 'Customer Relationships (CR)', accent: '#c084fc', placement: 'top-half', column: 3 },
  { key: 'ch', label: 'Channels (CH)', accent: '#60a5fa', placement: 'bottom-half', column: 3 },
  { key: 'cs', label: 'Customer Segments (CS)', accent: '#fb7185', placement: 'full', column: 4 },
  { key: 'cost', label: 'Cost Structure (C$)', accent: '#f87171', placement: 'bottom-wide', column: 0 },
  { key: 'revenue', label: 'Revenue Streams ($)', accent: '#34d399', placement: 'bottom-wide', column: 1 },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function wrapText(text: string, maxCharsPerLine: number, maxLines?: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return [''];
  }

  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;
    if (nextLine.length <= maxCharsPerLine) {
      currentLine = nextLine;
      continue;
    }

    if (currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      lines.push(word.slice(0, Math.max(1, maxCharsPerLine - 1)) + '…');
      currentLine = '';
    }

    if (maxLines && lines.length >= maxLines) {
      return appendEllipsis(lines.slice(0, maxLines));
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  if (maxLines && lines.length > maxLines) {
    return appendEllipsis(lines.slice(0, maxLines));
  }

  return lines;
}

function appendEllipsis(lines: string[]): string[] {
  if (lines.length === 0) {
    return ['…'];
  }

  const lastLine = lines[lines.length - 1];
  lines[lines.length - 1] = lastLine.endsWith('…') ? lastLine : `${lastLine.slice(0, Math.max(0, lastLine.length - 1))}…`;
  return lines;
}

function renderTextBlock(lines: string[], x: number, y: number, fontSize: number, lineHeight: number, fill: string, weight = 500): string {
  return `
    <text x="${x}" y="${y}" fill="${fill}" font-size="${fontSize}" font-weight="${weight}" font-family="${FONT_FAMILY}">
      ${lines.map((line, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`).join('')}
    </text>
  `;
}

function getBlockContentHeight(cardCount: number): number {
  if (cardCount === 0) {
    return EMPTY_BLOCK_HEIGHT;
  }

  return cardCount * CARD_HEIGHT + Math.max(cardCount - 1, 0) * CARD_GAP;
}

function getNeededBlockHeight(cardCount: number): number {
  return BLOCK_PADDING * 2 + BLOCK_HEADER_HEIGHT + 10 + getBlockContentHeight(cardCount);
}

function renderCard(card: CanvasCardItem, x: number, y: number, width: number, height: number): string {
  const color = COLOR_MAP[card.color || 'indigo'] || COLOR_MAP.indigo;
  const priority = PRIORITY_STYLES[card.priority];
  const textX = x + 14;
  const textY = y + 54;
  const maxCharsPerLine = Math.max(14, Math.floor((width - 28) / 8.4));
  const maxLines = Math.max(2, Math.floor((height - 62) / 19));
  const lines = wrapText(card.text, maxCharsPerLine, maxLines);

  return `
    <g>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="14" fill="${color.fill}" stroke="${color.stroke}" stroke-opacity="0.35" />
      <rect x="${x + 12}" y="${y + 10}" width="44" height="18" rx="9" fill="${priority.fill}" stroke="${priority.stroke}" stroke-opacity="0.45" />
      <text x="${x + 34}" y="${y + 23}" fill="${priority.text}" font-size="11" font-weight="700" text-anchor="middle" font-family="${FONT_FAMILY}" letter-spacing="0.9">${priority.label}</text>
      ${renderTextBlock(lines, textX, textY, 17, 19, color.text, 600)}
    </g>
  `;
}

function renderEmptyState(x: number, y: number, width: number, height: number): string {
  return `
    <g>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="14" fill="#0b1220" stroke="#334155" stroke-dasharray="8 6" stroke-opacity="0.55" />
      <text x="${x + width / 2}" y="${y + height / 2 - 4}" fill="#64748b" font-size="16" text-anchor="middle" font-family="${FONT_FAMILY}" font-weight="600">No cards yet</text>
      <text x="${x + width / 2}" y="${y + height / 2 + 18}" fill="#475569" font-size="13" text-anchor="middle" font-family="${FONT_FAMILY}">This block is currently empty.</text>
    </g>
  `;
}

function renderBlock(
  label: string,
  accent: string,
  cards: CanvasCardItem[],
  x: number,
  y: number,
  width: number,
  height: number
): string {
  const padding = BLOCK_PADDING;
  const headerHeight = BLOCK_HEADER_HEIGHT;
  const cardsTop = y + padding + headerHeight + 10;
  const availableHeight = height - headerHeight - padding * 2 - 10;
  const cardsWidth = width - padding * 2;

  let content: string;

  if (cards.length === 0) {
    content = renderEmptyState(x + padding, cardsTop, cardsWidth, Math.max(76, availableHeight));
  } else {
    const reservedOverflowNoticeHeight = 24;
    const fullContentHeight = getBlockContentHeight(cards.length);
    const cardHeight = CARD_HEIGHT;
    const usableHeight = fullContentHeight <= availableHeight ? availableHeight : Math.max(cardHeight, availableHeight - reservedOverflowNoticeHeight);
    const visibleCards = Math.max(1, Math.min(cards.length, Math.floor((usableHeight + CARD_GAP) / (cardHeight + CARD_GAP))));
    const overflowCount = cards.length - visibleCards;

    content = cards.slice(0, visibleCards).map((card, index) => {
      const cardY = cardsTop + index * (cardHeight + CARD_GAP);
      return renderCard(card, x + padding, cardY, cardsWidth, cardHeight);
    }).join('');

    if (overflowCount > 0) {
      const noticeY = y + height - 12;
      content += `<text x="${x + width - 16}" y="${noticeY}" fill="#64748b" font-size="13" text-anchor="end" font-family="${FONT_FAMILY}" font-weight="600">+${overflowCount} more</text>`;
    }
  }

  return `
    <g>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="24" fill="#111827" stroke="#1f2937" />
      <rect x="${x + 1}" y="${y + 1}" width="${width - 2}" height="${height - 2}" rx="23" fill="none" stroke="${accent}" stroke-opacity="0.22" />
      <text x="${x + 18}" y="${y + 28}" fill="${accent}" font-size="18" font-weight="800" font-family="${FONT_FAMILY}" letter-spacing="0.5">${escapeXml(label)}</text>
      <rect x="${x + width - 48}" y="${y + 12}" width="30" height="21" rx="10.5" fill="#020617" stroke="#334155" />
      <text x="${x + width - 33}" y="${y + 27}" fill="#94a3b8" font-size="13" font-weight="700" text-anchor="middle" font-family="${FONT_FAMILY}">${cards.length}</text>
      ${content}
    </g>
  `;
}

function buildCanvasSvg(canvas: BusinessModelCanvas): string {
  const contentWidth = PAGE_WIDTH - PAGE_PADDING * 2;
  const topRowY = PAGE_PADDING + HEADER_HEIGHT;
  const columnWidth = (contentWidth - GRID_GAP * 4) / 5;
  const bottomBlockWidth = (contentWidth - GRID_GAP) / 2;

  const fullColumnHeight = Math.max(
    getNeededBlockHeight(canvas.blocks.kp.length),
    getNeededBlockHeight(canvas.blocks.vp.length),
    getNeededBlockHeight(canvas.blocks.cs.length)
  );
  const operationsColumnHeight =
    getNeededBlockHeight(canvas.blocks.ka.length) + GRID_GAP + getNeededBlockHeight(canvas.blocks.kr.length);
  const customersColumnHeight =
    getNeededBlockHeight(canvas.blocks.cr.length) + GRID_GAP + getNeededBlockHeight(canvas.blocks.ch.length);
  const topRowHeight = Math.max(MIN_TOP_ROW_HEIGHT, fullColumnHeight, operationsColumnHeight, customersColumnHeight);
  const bottomRowY = topRowY + topRowHeight + GRID_GAP;
  const bottomRowHeight = Math.max(
    MIN_BOTTOM_ROW_HEIGHT,
    getNeededBlockHeight(canvas.blocks.cost.length),
    getNeededBlockHeight(canvas.blocks.revenue.length)
  );
  const pageHeight = bottomRowY + bottomRowHeight + PAGE_PADDING + FOOTER_HEIGHT;

  const descriptionLines = wrapText(canvas.description, 120, 2);
  const blocksMarkup = BLOCKS.map((block) => {
    const cards = canvas.blocks[block.key];
    let x = PAGE_PADDING + block.column * (columnWidth + GRID_GAP);
    let y = topRowY;
    let width = columnWidth;
    let height = topRowHeight;

    if (block.placement === 'top-half') {
      height = getNeededBlockHeight(cards.length);
    }

    if (block.placement === 'bottom-half') {
      const topBlockKey = block.column === 1 ? 'ka' : 'cr';
      const topBlockHeight = getNeededBlockHeight(canvas.blocks[topBlockKey].length);
      y = topRowY + topBlockHeight + GRID_GAP;
      height = getNeededBlockHeight(cards.length);
    }

    if (block.placement === 'bottom-wide') {
      y = bottomRowY;
      width = bottomBlockWidth;
      height = bottomRowHeight;
      x = PAGE_PADDING + block.column * (bottomBlockWidth + GRID_GAP);
    }

    return renderBlock(block.label, block.accent, cards, x, y, width, height);
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${PAGE_WIDTH}" height="${pageHeight}" viewBox="0 0 ${PAGE_WIDTH} ${pageHeight}" role="img" aria-labelledby="bmc-title bmc-desc">
  <title id="bmc-title">${escapeXml(canvas.name)} Business Model Canvas</title>
  <desc id="bmc-desc">${escapeXml(canvas.description)}</desc>
  <defs>
    <linearGradient id="pageGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="50%" stop-color="#111827" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <linearGradient id="brandAccent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2dd4bf" />
      <stop offset="100%" stop-color="#818cf8" />
    </linearGradient>
  </defs>

  <rect width="${PAGE_WIDTH}" height="${pageHeight}" fill="url(#pageGlow)" />
  <circle cx="1440" cy="120" r="180" fill="#0f766e" fill-opacity="0.10" />
  <circle cx="180" cy="${pageHeight - 120}" r="220" fill="#4f46e5" fill-opacity="0.12" />

  <g>
    <rect x="${PAGE_PADDING}" y="${PAGE_PADDING}" width="${contentWidth}" height="${HEADER_HEIGHT - 22}" rx="24" fill="#0f172a" fill-opacity="0.88" stroke="#1e293b" />
    <rect x="${PAGE_PADDING + 18}" y="${PAGE_PADDING + 18}" width="46" height="46" rx="16" fill="url(#brandAccent)" />
    <text x="${PAGE_PADDING + 41}" y="${PAGE_PADDING + 48}" text-anchor="middle" fill="#020617" font-size="20" font-weight="800" font-family="${FONT_FAMILY}">BMC</text>
    <text x="${PAGE_PADDING + 82}" y="${PAGE_PADDING + 36}" fill="#f8fafc" font-size="34" font-weight="800" font-family="${FONT_FAMILY}">${escapeXml(canvas.name)}</text>
    <text x="${PAGE_PADDING + 82}" y="${PAGE_PADDING + 64}" fill="#94a3b8" font-size="16" font-weight="600" font-family="${FONT_FAMILY}">Business Model Canvas</text>
    ${renderTextBlock(descriptionLines, PAGE_PADDING + 82, PAGE_PADDING + 90, 15, 18, '#94a3b8', 500)}

  </g>

  ${blocksMarkup}
</svg>`;
}

export function exportCanvasAsSvg(canvas: BusinessModelCanvas): void {
  const markup = buildCanvasSvg(canvas);
  const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${slugify(canvas.name)}-canvas.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
