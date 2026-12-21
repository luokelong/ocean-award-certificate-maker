import React from 'react';
import type {
  CertificateLayoutMode,
  HostTier,
  OceanBadgeId,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink charcoal linework & ocean outline crest',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#0F172A]', 'bg-[#64748B]'],
  },
  {
    id: 'deep-harbor',
    name: 'Deep Harbor',
    description: 'Nautical navy double border with maritime gold seal',
    isPro: true,
    swatchClasses: ['bg-[#FAFBFD]', 'bg-[#123456]', 'bg-[#B88A44]'],
  },
  {
    id: 'coral-reef',
    name: 'Coral Reef',
    description: 'Warm ivory sheet with coral ribbon & sea-teal waves',
    isPro: true,
    swatchClasses: ['bg-[#FFFDF9]', 'bg-[#D95D47]', 'bg-[#1B7F8E]'],
  },
  {
    id: 'lagoon-mist',
    name: 'Lagoon Mist',
    description: 'Seafoam tint with cerulean wave canopy & sky accents',
    isPro: true,
    swatchClasses: ['bg-[#F3FAFC]', 'bg-[#0E7490]', 'bg-[#38BDF8]'],
  },
];

interface OceanThemePalette {
  pageFill: string;
  cardFill: string;
  frameStroke: string;
  frameWidth: number;
  innerFrameStroke: string | null;
  topWaveBandFill: string | null;
  topWaveBandAccent: string | null;
  topWaveTextFill: string;
  kickerFill: string;
  titleFill: string;
  recipientFill: string;
  bodyFill: string;
  mutedFill: string;
  ruleStroke: string;
  waveStroke: string;
  emblemFill: string;
  emblemStroke: string;
  emblemDetailStroke: string;
  emblemOutlineOnly: boolean;
  sealOuterStroke: string;
  sealInnerFill: string;
  sealInnerStroke: string;
  sealTextFill: string;
  cutLineStroke: string;
  titleFont: string;
  recipientFont: string;
  bodyFont: string;
  metaFont: string;
}

const THEME_PALETTES: Record<ThemeId, OceanThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    frameStroke: '#0F172A',
    frameWidth: 1.15,
    innerFrameStroke: null,
    topWaveBandFill: null,
    topWaveBandAccent: null,
    topWaveTextFill: '#0F172A',
    kickerFill: '#475569',
    titleFill: '#0F172A',
    recipientFill: '#0F172A',
    bodyFill: '#334155',
    mutedFill: '#64748B',
    ruleStroke: '#334155',
    waveStroke: '#64748B',
    emblemFill: '#FFFFFF',
    emblemStroke: '#0F172A',
    emblemDetailStroke: '#475569',
    emblemOutlineOnly: true,
    sealOuterStroke: '#0F172A',
    sealInnerFill: '#FFFFFF',
    sealInnerStroke: '#475569',
    sealTextFill: '#0F172A',
    cutLineStroke: '#94A3B8',
    titleFont: '"Times", Georgia, serif',
    recipientFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'deep-harbor': {
    pageFill: '#FAFBFD',
    cardFill: '#FFFFFF',
    frameStroke: '#123456',
    frameWidth: 1.6,
    innerFrameStroke: '#B88A44',
    topWaveBandFill: null,
    topWaveBandAccent: null,
    topWaveTextFill: '#123456',
    kickerFill: '#B88A44',
    titleFill: '#123456',
    recipientFill: '#0E2944',
    bodyFill: '#334E68',
    mutedFill: '#627D98',
    ruleStroke: '#9FB3C8',
    waveStroke: '#B88A44',
    emblemFill: '#123456',
    emblemStroke: '#123456',
    emblemDetailStroke: '#FAFBFD',
    emblemOutlineOnly: false,
    sealOuterStroke: '#B88A44',
    sealInnerFill: '#FBF6EC',
    sealInnerStroke: '#B88A44',
    sealTextFill: '#8C662A',
    cutLineStroke: '#9FB3C8',
    titleFont: '"Times", Georgia, serif',
    recipientFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'coral-reef': {
    pageFill: '#FFFDF9',
    cardFill: '#FFFDF9',
    frameStroke: '#1B7F8E',
    frameWidth: 1.35,
    innerFrameStroke: null,
    topWaveBandFill: '#EBF6F7',
    topWaveBandAccent: '#1B7F8E',
    topWaveTextFill: '#135E6A',
    kickerFill: '#D95D47',
    titleFill: '#134E5E',
    recipientFill: '#1C2E35',
    bodyFill: '#455A64',
    mutedFill: '#6E7F87',
    ruleStroke: '#C8A99D',
    waveStroke: '#D95D47',
    emblemFill: '#D95D47',
    emblemStroke: '#D95D47',
    emblemDetailStroke: '#FFFDF9',
    emblemOutlineOnly: false,
    sealOuterStroke: '#D95D47',
    sealInnerFill: '#FDF1EE',
    sealInnerStroke: '#1B7F8E',
    sealTextFill: '#B64632',
    cutLineStroke: '#94B8BE',
    titleFont: '"Helvetica", Arial, sans-serif',
    recipientFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'lagoon-mist': {
    pageFill: '#F3FAFC',
    cardFill: '#FFFFFF',
    frameStroke: '#0E7490',
    frameWidth: 1.35,
    innerFrameStroke: '#BAE6FD',
    topWaveBandFill: '#0E7490',
    topWaveBandAccent: '#38BDF8',
    topWaveTextFill: '#FFFFFF',
    kickerFill: '#0284C7',
    titleFill: '#0C3547',
    recipientFill: '#0E4C63',
    bodyFill: '#33596B',
    mutedFill: '#5E8091',
    ruleStroke: '#93C5DA',
    waveStroke: '#38BDF8',
    emblemFill: '#0E7490',
    emblemStroke: '#0E7490',
    emblemDetailStroke: '#F0F9FF',
    emblemOutlineOnly: false,
    sealOuterStroke: '#0E7490',
    sealInnerFill: '#E0F4FA',
    sealInnerStroke: '#38BDF8',
    sealTextFill: '#0E7490',
    cutLineStroke: '#7DD3FC',
    titleFont: '"Times", Georgia, serif',
    recipientFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
};

function buildWavePath(
  startX: number,
  endX: number,
  y: number,
  cycles: number,
  amplitude: number
): string {
  const width = endX - startX;
  const step = width / cycles;
  let d = `M ${startX.toFixed(2)} ${y.toFixed(2)}`;
  for (let i = 0; i < cycles; i += 1) {
    const x0 = startX + i * step;
    const xMid = x0 + step / 2;
    const x1 = x0 + step;
    d += ` Q ${(x0 + step * 0.25).toFixed(2)} ${(y - amplitude).toFixed(2)} ${xMid.toFixed(2)} ${y.toFixed(2)}`;
    d += ` Q ${(x0 + step * 0.75).toFixed(2)} ${(y + amplitude).toFixed(2)} ${x1.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

function buildWaveBandPath(
  x: number,
  y: number,
  width: number,
  bandHeight: number,
  cycles: number,
  amplitude: number
): string {
  const bottomY = y + bandHeight;
  const wave = buildWavePath(x, x + width, bottomY, cycles, amplitude);
  return `${wave} L ${(x + width).toFixed(2)} ${y.toFixed(2)} L ${x.toFixed(2)} ${y.toFixed(2)} Z`;
}

function wrapSvgText(
  rawText: string,
  maxCharsPerLine: number,
  maxLines: number
): string[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return [];
  }

  const paragraphs = normalized.split('\n');
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      continue;
    }

    let currentLine = '';
    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (candidate.length <= maxCharsPerLine) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          if (lines.length === maxLines) {
            const last = lines[maxLines - 1];
            lines[maxLines - 1] =
              last.length >= maxCharsPerLine
                ? `${last.slice(0, maxCharsPerLine - 1).trimEnd()}…`
                : `${last}…`;
            return lines;
          }
        }
        if (word.length > maxCharsPerLine) {
          currentLine = `${word.slice(0, maxCharsPerLine - 1)}…`;
        } else {
          currentLine = word;
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine);
      if (lines.length === maxLines) {
        return lines;
      }
    }
  }

  return lines.slice(0, maxLines);
}

function clampSingleLine(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function getAdaptiveFontSize(
  text: string,
  tiers: Array<{ maxLen: number; size: number }>,
  fallbackSize: number
): number {
  const len = text.trim().length;
  for (const tier of tiers) {
    if (len <= tier.maxLen) {
      return tier.size;
    }
  }
  return fallbackSize;
}

interface OceanEmblemProps {
  badgeId: OceanBadgeId;
  x: number;
  y: number;
  scale: number;
  fill: string;
  stroke: string;
  detailStroke: string;
  outlineOnly: boolean;
}

function OceanEmblem({
  badgeId,
  x,
  y,
  scale,
  fill,
  stroke,
  detailStroke,
  outlineOnly,
}: OceanEmblemProps) {
  const shapeFill = outlineOnly ? 'none' : fill;
  const shapeStroke = stroke;
  const innerLineStroke = outlineOnly ? stroke : detailStroke;

  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${scale.toFixed(3)})`}>
      {badgeId === 'whale' ? (
        <g>
          {/* Twin water spout arcs */}
          <path
            d="M 4 -12 C 3 -17 0 -19.5 -3 -18.5"
            fill="none"
            stroke={shapeStroke}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <path
            d="M 4 -12 C 5 -17 8 -19.5 11 -18.5"
            fill="none"
            stroke={shapeStroke}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <circle cx={-4.5} cy={-16.5} r={1.1} fill={shapeStroke} />
          <circle cx={12.5} cy={-16.5} r={1.1} fill={shapeStroke} />

          {/* Whale body & tail flukes */}
          <path
            d="M 16.5 4.5 C 17.5 -3.5 12 -10.5 2 -10.5 C -6 -10.5 -10.5 -3.5 -13.5 3 C -16.5 -1 -19.5 -4.5 -21.5 -3.5 C -20.5 0.5 -18.5 3.5 -15 5 C -18 6.5 -20.5 9.5 -19.5 12 C -16.5 12 -13.5 9 -10.5 6.8 C -5 9.2 4 9.5 11.5 9 C 14.8 8.7 16.2 7 16.5 4.5 Z"
            fill={shapeFill}
            stroke={shapeStroke}
            strokeWidth={1.65}
            strokeLinejoin="round"
          />

          {/* Eye & smile */}
          <circle cx={9.5} cy={0.2} r={1.5} fill={innerLineStroke} />
          <path
            d="M 10.5 5.4 Q 13.5 6 16 4.4"
            fill="none"
            stroke={innerLineStroke}
            strokeWidth={1.3}
            strokeLinecap="round"
          />
          <path
            d="M -1 5.8 Q 4 4.2 8.2 6.8"
            fill="none"
            stroke={innerLineStroke}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        </g>
      ) : badgeId === 'starfish' ? (
        <g>
          <polygon
            points="0,-19 4.5,-6.2 18.1,-5.9 7.2,2.4 11.2,15.4 0,7.6 -11.2,15.4 -7.2,2.4 -18.1,-5.9 -4.5,-6.2"
            fill={shapeFill}
            stroke={shapeStroke}
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={-12.5}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={11.8}
            y2={-3.8}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={7.3}
            y2={10}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={-7.3}
            y2={10}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={-11.8}
            y2={-3.8}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <circle
            cx={0}
            cy={0}
            r={2.3}
            fill={outlineOnly ? '#FFFFFF' : innerLineStroke}
            stroke={outlineOnly ? shapeStroke : 'none'}
            strokeWidth={1.1}
          />
        </g>
      ) : badgeId === 'anchor' ? (
        <g>
          <circle
            cx={0}
            cy={-15}
            r={3.8}
            fill="none"
            stroke={shapeStroke}
            strokeWidth={2.1}
          />
          <line
            x1={0}
            y1={-11}
            x2={0}
            y2={16}
            stroke={shapeStroke}
            strokeWidth={2.35}
            strokeLinecap="round"
          />
          <line
            x1={-9.5}
            y1={-6}
            x2={9.5}
            y2={-6}
            stroke={shapeStroke}
            strokeWidth={2.15}
            strokeLinecap="round"
          />
          <path
            d="M -14.5 5 C -13.5 13.5 -6 17 0 16 C 6 17 13.5 13.5 14.5 5"
            fill="none"
            stroke={shapeStroke}
            strokeWidth={2.35}
            strokeLinecap="round"
          />
          <polygon
            points="-14.5,0.8 -18.8,7.2 -10.8,6.6"
            fill={shapeFill === 'none' ? '#FFFFFF' : shapeFill}
            stroke={shapeStroke}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
          <polygon
            points="14.5,0.8 18.8,7.2 10.8,6.6"
            fill={shapeFill === 'none' ? '#FFFFFF' : shapeFill}
            stroke={shapeStroke}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
          <circle cx={0} cy={-6} r={2} fill={shapeStroke} />
        </g>
      ) : (
        <g>
          {/* Scalloped fan seashell */}
          <path
            d="M -5.5 15.5 L 5.5 15.5 L 7 11.2 C 14.5 9.2 19 3 18 -4.2 C 17 -9.2 13 -13 8 -14 C 4.8 -17.2 -4.8 -17.2 -8 -14 C -13 -13 -17 -9.2 -18 -4.2 C -19 3 -14.5 9.2 -7 11.2 Z"
            fill={shapeFill}
            stroke={shapeStroke}
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
          <line
            x1={0}
            y1={11.5}
            x2={0}
            y2={-15.5}
            stroke={innerLineStroke}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
          <line
            x1={-1.2}
            y1={11.5}
            x2={-7.8}
            y2={-13.2}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={1.2}
            y1={11.5}
            x2={7.8}
            y2={-13.2}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={-2.8}
            y1={11.5}
            x2={-14.2}
            y2={-7.5}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={2.8}
            y1={11.5}
            x2={14.2}
            y2={-7.5}
            stroke={innerLineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <line
            x1={-7}
            y1={15.5}
            x2={7}
            y2={15.5}
            stroke={shapeStroke}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}

interface OceanSealProps {
  cx: number;
  cy: number;
  radius: number;
  badgeId: OceanBadgeId;
  palette: OceanThemePalette;
}

function OceanSeal({ cx, cy, radius, badgeId, palette }: OceanSealProps) {
  const emblemScale = radius / 42;
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill={palette.sealInnerFill}
        stroke={palette.sealOuterStroke}
        strokeWidth={1.4}
      />
      <circle
        cx={cx}
        cy={cy}
        r={radius - 4.2}
        fill="none"
        stroke={palette.sealInnerStroke}
        strokeWidth={0.85}
        strokeDasharray="2.5 2.5"
      />
      <OceanEmblem
        badgeId={badgeId}
        x={cx}
        y={cy - 1}
        scale={emblemScale}
        fill={palette.sealOuterStroke}
        stroke={palette.sealOuterStroke}
        detailStroke={palette.sealInnerFill}
        outlineOnly={palette.emblemOutlineOnly}
      />
    </g>
  );
}

interface CornerAccentProps {
  x: number;
  y: number;
  w: number;
  h: number;
  inset: number;
  color: string;
}

function CornerDiamonds({ x, y, w, h, inset, color }: CornerAccentProps) {
  const points = [
    { cx: x + inset, cy: y + inset },
    { cx: x + w - inset, cy: y + inset },
    { cx: x + inset, cy: y + h - inset },
    { cx: x + w - inset, cy: y + h - inset },
  ];
  const r = 3.2;

  return (
    <g>
      {points.map((pt, idx) => (
        <polygon
          key={idx}
          points={`${pt.cx},${pt.cy - r} ${pt.cx + r},${pt.cy} ${pt.cx},${pt.cy + r} ${pt.cx - r},${pt.cy}`}
          fill={color}
        />
      ))}
    </g>
  );
}

export interface OceanCertificateCanvasProps {
  awardTitle: string;
  awardSubtitle: string;
  recipientName: string;
  secondRecipientName: string;
  citation: string;
  presenterName: string;
  awardDate: string;
  layoutMode: CertificateLayoutMode;
  badgeId: OceanBadgeId;
  showSeal: boolean;
  showCutGuide: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function OceanCertificateCanvas({
  awardTitle,
  awardSubtitle,
  recipientName,
  secondRecipientName,
  citation,
  presenterName,
  awardDate,
  layoutMode,
  badgeId,
  showSeal,
  showCutGuide,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: OceanCertificateCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const cleanTitle = clampSingleLine(awardTitle || 'Ocean Star Award', 48);
  const cleanSubtitle = clampSingleLine(
    awardSubtitle || 'Certificate of Achievement',
    48
  );
  const cleanRecipient1 = clampSingleLine(recipientName, 44);
  const cleanRecipient2 = clampSingleLine(secondRecipientName, 44);
  const cleanPresenter = clampSingleLine(presenterName, 44);
  const cleanDate = clampSingleLine(awardDate, 28);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const renderFullPageCertificate = () => {
    const hasTopWaveBand = Boolean(palette.topWaveBandFill);
    const isDarkHeaderBand = themeId === 'lagoon-mist';
    const topBandH = isDarkHeaderBand ? 126 : 114;

    const titleSize = getAdaptiveFontSize(
      cleanTitle,
      [
        { maxLen: 20, size: 32 },
        { maxLen: 28, size: 27 },
        { maxLen: 36, size: 23 },
      ],
      19.5
    );

    const recipientSize = getAdaptiveFontSize(
      cleanRecipient1,
      [
        { maxLen: 18, size: 34 },
        { maxLen: 26, size: 28 },
        { maxLen: 34, size: 23 },
      ],
      19
    );

    const citationLines = wrapSvgText(citation, 54, 3);

    // Proportional vertical anchors across US Letter (720pt) and A4 (769.89pt)
    const crestY = innerY + (hasTopWaveBand ? 56 : 74);
    const kickerY = hasTopWaveBand ? innerY + topBandH + 44 : innerY + 138;
    const titleY = kickerY + 42;
    const dividerY = titleY + 26;
    const presentedToY = dividerY + 48;
    const recipientRuleY = presentedToY + 66;
    const citationStartY = recipientRuleY + 44;
    const citationLineStep = 22;

    const bottomMetaY = innerY + innerH - 86;
    const leftColCenterX = innerX + innerW * 0.23;
    const rightColCenterX = innerX + innerW * 0.77;
    const sigLineHalfW = 86;
    const footerWatermarkY = innerY + innerH - 14;

    const emblemFillForHeader = isDarkHeaderBand ? '#FFFFFF' : palette.emblemFill;
    const emblemStrokeForHeader = isDarkHeaderBand ? '#FFFFFF' : palette.emblemStroke;
    const emblemDetailForHeader = isDarkHeaderBand
      ? palette.topWaveBandFill ?? '#0E7490'
      : palette.emblemDetailStroke;

    return (
      <g>
        {/* Full-bleed paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Inner certificate surface */}
        <rect
          x={innerX}
          y={innerY}
          width={innerW}
          height={innerH}
          fill={palette.cardFill}
        />

        {/* Optional curved ocean wave header band (Coral Reef / Lagoon Mist) */}
        {hasTopWaveBand && palette.topWaveBandFill ? (
          <g>
            <path
              d={buildWaveBandPath(innerX, innerY, innerW, topBandH, 4, 8)}
              fill={palette.topWaveBandFill}
            />
            {palette.topWaveBandAccent ? (
              <path
                d={buildWavePath(innerX, innerX + innerW, innerY + topBandH + 6, 4, 8)}
                fill="none"
                stroke={palette.topWaveBandAccent}
                strokeWidth={1.25}
              />
            ) : null}
          </g>
        ) : null}

        {/* Safe margin outer frame */}
        <rect
          x={innerX}
          y={innerY}
          width={innerW}
          height={innerH}
          fill="none"
          stroke={palette.frameStroke}
          strokeWidth={palette.frameWidth}
        />

        {/* Optional inner hairline border (Deep Harbor / Lagoon Mist) */}
        {palette.innerFrameStroke ? (
          <rect
            x={innerX + 6}
            y={innerY + 6}
            width={innerW - 12}
            height={innerH - 12}
            fill="none"
            stroke={palette.innerFrameStroke}
            strokeWidth={0.75}
          />
        ) : null}

        {/* Subtle corner diamonds for Deep Harbor */}
        {themeId === 'deep-harbor' ? (
          <CornerDiamonds
            x={innerX}
            y={innerY}
            w={innerW}
            h={innerH}
            inset={16}
            color="#B88A44"
          />
        ) : null}

        {/* Top Ocean Emblem Crest with minimalist wave flanks */}
        <g>
          <path
            d={buildWavePath(centerX - 142, centerX - 50, crestY, 2, 3.5)}
            fill="none"
            stroke={isDarkHeaderBand ? '#7DD3FC' : palette.waveStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <path
            d={buildWavePath(centerX + 50, centerX + 142, crestY, 2, 3.5)}
            fill="none"
            stroke={isDarkHeaderBand ? '#7DD3FC' : palette.waveStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <circle
            cx={centerX}
            cy={crestY}
            r={34}
            fill={isDarkHeaderBand ? '#0C5F76' : palette.cardFill}
            stroke={isDarkHeaderBand ? '#7DD3FC' : palette.waveStroke}
            strokeWidth={1.15}
          />
          <OceanEmblem
            badgeId={badgeId}
            x={centerX}
            y={crestY}
            scale={1.08}
            fill={emblemFillForHeader}
            stroke={emblemStrokeForHeader}
            detailStroke={emblemDetailForHeader}
            outlineOnly={isDarkHeaderBand ? false : palette.emblemOutlineOnly}
          />
        </g>

        {/* Award Kicker / Subtitle */}
        <text
          x={centerX}
          y={kickerY}
          fill={palette.kickerFill}
          fontFamily={palette.metaFont}
          fontSize={10.5}
          fontWeight={700}
          letterSpacing={2.6}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {cleanSubtitle.toUpperCase()}
        </text>

        {/* Primary Award Title */}
        <text
          x={centerX}
          y={titleY}
          fill={palette.titleFill}
          fontFamily={palette.titleFont}
          fontSize={titleSize}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {cleanTitle}
        </text>

        {/* Minimalist Wave Divider beneath Title */}
        <path
          d={buildWavePath(centerX - 88, centerX + 88, dividerY, 4, 3.2)}
          fill="none"
          stroke={palette.waveStroke}
          strokeWidth={1.25}
          strokeLinecap="round"
        />

        {/* Presented To Lead-in */}
        <text
          x={centerX}
          y={presentedToY}
          fill={palette.mutedFill}
          fontFamily={palette.bodyFont}
          fontSize={10.5}
          fontWeight={400}
          letterSpacing={1.8}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PROUDLY PRESENTED TO
        </text>

        {/* Recipient Name + Crisp Baseline Rule (blank-safe for handwriting) */}
        {cleanRecipient1 ? (
          <text
            x={centerX}
            y={recipientRuleY - 12}
            fill={palette.recipientFill}
            fontFamily={palette.recipientFont}
            fontSize={recipientSize}
            fontWeight={700}
            fontStyle="italic"
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {cleanRecipient1}
          </text>
        ) : null}

        <line
          x1={centerX - 188}
          y1={recipientRuleY}
          x2={centerX + 188}
          y2={recipientRuleY}
          stroke={palette.ruleStroke}
          strokeWidth={0.95}
        />

        {/* Wrapped Achievement Citation (up to 3 clean lines) */}
        {citationLines.map((line, index) => (
          <text
            key={index}
            x={centerX}
            y={citationStartY + index * citationLineStep}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={12.5}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        ))}

        {/* Bottom Subtle Wave Horizon above Signature Row */}
        <g>
          <circle
            cx={centerX - 118}
            cy={bottomMetaY - 62}
            r={2}
            fill={palette.waveStroke}
          />
          <path
            d={buildWavePath(centerX - 102, centerX + 102, bottomMetaY - 62, 5, 2.4)}
            fill="none"
            stroke={palette.waveStroke}
            strokeWidth={0.95}
            strokeLinecap="round"
          />
          <circle
            cx={centerX + 118}
            cy={bottomMetaY - 62}
            r={2}
            fill={palette.waveStroke}
          />
        </g>

        {/* Bottom Row: Presented By (Left), Optional Ocean Seal (Center), Date (Right) */}
        <g>
          {/* Left: Presented By */}
          {cleanPresenter ? (
            <text
              x={leftColCenterX}
              y={bottomMetaY - 9}
              fill={palette.titleFill}
              fontFamily={palette.bodyFont}
              fontSize={11}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {clampSingleLine(cleanPresenter, 28)}
            </text>
          ) : null}
          <line
            x1={leftColCenterX - sigLineHalfW}
            y1={bottomMetaY}
            x2={leftColCenterX + sigLineHalfW}
            y2={bottomMetaY}
            stroke={palette.ruleStroke}
            strokeWidth={0.85}
          />
          <text
            x={leftColCenterX}
            y={bottomMetaY + 15}
            fill={palette.mutedFill}
            fontFamily={palette.metaFont}
            fontSize={8.5}
            fontWeight={600}
            letterSpacing={1.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PRESENTED BY
          </text>

          {/* Center: Optional Circular Ocean Seal */}
          {showSeal ? (
            <OceanSeal
              cx={centerX}
              cy={bottomMetaY - 4}
              radius={31}
              badgeId={badgeId}
              palette={palette}
            />
          ) : null}

          {/* Right: Date */}
          {cleanDate ? (
            <text
              x={rightColCenterX}
              y={bottomMetaY - 9}
              fill={palette.titleFill}
              fontFamily={palette.bodyFont}
              fontSize={11}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {cleanDate}
            </text>
          ) : null}
          <line
            x1={rightColCenterX - sigLineHalfW}
            y1={bottomMetaY}
            x2={rightColCenterX + sigLineHalfW}
            y2={bottomMetaY}
            stroke={palette.ruleStroke}
            strokeWidth={0.85}
          />
          <text
            x={rightColCenterX}
            y={bottomMetaY + 15}
            fill={palette.mutedFill}
            fontFamily={palette.metaFont}
            fontSize={8.5}
            fontWeight={600}
            letterSpacing={1.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            DATE
          </text>
        </g>

        {/* Conditional Free Watermark (Free tier + Free theme ONLY) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerWatermarkY}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </g>
    );
  };

  const renderHalfPageCard = (
    cardY: number,
    cardH: number,
    cardRecipient: string,
    cardKey: string
  ) => {
    const hasTopWaveBand = Boolean(palette.topWaveBandFill);
    const isDarkHeaderBand = themeId === 'lagoon-mist';
    const topBandH = isDarkHeaderBand ? 54 : 46;

    const titleSize = getAdaptiveFontSize(
      cleanTitle,
      [
        { maxLen: 22, size: 21 },
        { maxLen: 32, size: 18 },
      ],
      15.5
    );

    const recipientSize = getAdaptiveFontSize(
      cardRecipient,
      [
        { maxLen: 20, size: 22 },
        { maxLen: 28, size: 18.5 },
      ],
      15.5
    );

    const citationLines = wrapSvgText(citation, 64, 2);

    const headerCenterY = cardY + (hasTopWaveBand ? topBandH * 0.5 : 34);
    const kickerY = hasTopWaveBand ? cardY + topBandH + 25 : cardY + 72;
    const titleY = kickerY + 27;
    const presentedToY = titleY + 24;
    const recipientRuleY = presentedToY + 38;
    const citationStartY = recipientRuleY + 24;
    const citationStep = 16;
    const bottomMetaY = cardY + cardH - 36;

    const leftColCenterX = innerX + innerW * 0.23;
    const rightColCenterX = innerX + innerW * 0.77;
    const sigLineHalfW = 78;

    const emblemFillForHeader = isDarkHeaderBand ? '#FFFFFF' : palette.emblemFill;
    const emblemStrokeForHeader = isDarkHeaderBand ? '#FFFFFF' : palette.emblemStroke;
    const emblemDetailForHeader = isDarkHeaderBand
      ? palette.topWaveBandFill ?? '#0E7490'
      : palette.emblemDetailStroke;

    return (
      <g key={cardKey}>
        {/* Card surface */}
        <rect
          x={innerX}
          y={cardY}
          width={innerW}
          height={cardH}
          fill={palette.cardFill}
        />

        {/* Optional wave top band */}
        {hasTopWaveBand && palette.topWaveBandFill ? (
          <g>
            <path
              d={buildWaveBandPath(innerX, cardY, innerW, topBandH, 5, 5)}
              fill={palette.topWaveBandFill}
            />
            {palette.topWaveBandAccent ? (
              <path
                d={buildWavePath(innerX, innerX + innerW, cardY + topBandH + 4, 5, 5)}
                fill="none"
                stroke={palette.topWaveBandAccent}
                strokeWidth={1}
              />
            ) : null}
          </g>
        ) : null}

        {/* Outer card border */}
        <rect
          x={innerX}
          y={cardY}
          width={innerW}
          height={cardH}
          fill="none"
          stroke={palette.frameStroke}
          strokeWidth={palette.frameWidth}
        />

        {/* Optional inner hairline rule */}
        {palette.innerFrameStroke ? (
          <rect
            x={innerX + 4.5}
            y={cardY + 4.5}
            width={innerW - 9}
            height={cardH - 9}
            fill="none"
            stroke={palette.innerFrameStroke}
            strokeWidth={0.65}
          />
        ) : null}

        {/* Corner diamonds for Deep Harbor */}
        {themeId === 'deep-harbor' ? (
          <CornerDiamonds
            x={innerX}
            y={cardY}
            w={innerW}
            h={cardH}
            inset={12}
            color="#B88A44"
          />
        ) : null}

        {/* Top Emblem + Wave Flanks */}
        <g>
          <path
            d={buildWavePath(centerX - 132, centerX - 34, headerCenterY, 2, 2.8)}
            fill="none"
            stroke={isDarkHeaderBand ? '#7DD3FC' : palette.waveStroke}
            strokeWidth={1}
            strokeLinecap="round"
          />
          <path
            d={buildWavePath(centerX + 34, centerX + 132, headerCenterY, 2, 2.8)}
            fill="none"
            stroke={isDarkHeaderBand ? '#7DD3FC' : palette.waveStroke}
            strokeWidth={1}
            strokeLinecap="round"
          />
          <circle
            cx={centerX}
            cy={headerCenterY}
            r={21}
            fill={isDarkHeaderBand ? '#0C5F76' : palette.cardFill}
            stroke={isDarkHeaderBand ? '#7DD3FC' : palette.waveStroke}
            strokeWidth={1}
          />
          <OceanEmblem
            badgeId={badgeId}
            x={centerX}
            y={headerCenterY}
            scale={0.68}
            fill={emblemFillForHeader}
            stroke={emblemStrokeForHeader}
            detailStroke={emblemDetailForHeader}
            outlineOnly={isDarkHeaderBand ? false : palette.emblemOutlineOnly}
          />
        </g>

        {/* Kicker & Title */}
        <text
          x={centerX}
          y={kickerY}
          fill={palette.kickerFill}
          fontFamily={palette.metaFont}
          fontSize={8.5}
          fontWeight={700}
          letterSpacing={2.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {cleanSubtitle.toUpperCase()}
        </text>

        <text
          x={centerX}
          y={titleY}
          fill={palette.titleFill}
          fontFamily={palette.titleFont}
          fontSize={titleSize}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {cleanTitle}
        </text>

        {/* Presented To + Recipient Name */}
        <text
          x={centerX}
          y={presentedToY}
          fill={palette.mutedFill}
          fontFamily={palette.bodyFont}
          fontSize={8.5}
          fontWeight={400}
          letterSpacing={1.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PROUDLY PRESENTED TO
        </text>

        {cardRecipient ? (
          <text
            x={centerX}
            y={recipientRuleY - 8}
            fill={palette.recipientFill}
            fontFamily={palette.recipientFont}
            fontSize={recipientSize}
            fontWeight={700}
            fontStyle="italic"
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {cardRecipient}
          </text>
        ) : null}

        <line
          x1={centerX - 164}
          y1={recipientRuleY}
          x2={centerX + 164}
          y2={recipientRuleY}
          stroke={palette.ruleStroke}
          strokeWidth={0.85}
        />

        {/* Wrapped Achievement Citation (up to 2 crisp lines) */}
        {citationLines.map((line, idx) => (
          <text
            key={idx}
            x={centerX}
            y={citationStartY + idx * citationStep}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={10.5}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        ))}

        {/* Bottom Metadata Row */}
        <g>
          {cleanPresenter ? (
            <text
              x={leftColCenterX}
              y={bottomMetaY - 7}
              fill={palette.titleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {clampSingleLine(cleanPresenter, 26)}
            </text>
          ) : null}
          <line
            x1={leftColCenterX - sigLineHalfW}
            y1={bottomMetaY}
            x2={leftColCenterX + sigLineHalfW}
            y2={bottomMetaY}
            stroke={palette.ruleStroke}
            strokeWidth={0.75}
          />
          <text
            x={leftColCenterX}
            y={bottomMetaY + 12}
            fill={palette.mutedFill}
            fontFamily={palette.metaFont}
            fontSize={7.5}
            fontWeight={600}
            letterSpacing={1.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PRESENTED BY
          </text>

          {showSeal ? (
            <OceanSeal
              cx={centerX}
              cy={bottomMetaY - 4}
              radius={20}
              badgeId={badgeId}
              palette={palette}
            />
          ) : null}

          {cleanDate ? (
            <text
              x={rightColCenterX}
              y={bottomMetaY - 7}
              fill={palette.titleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {cleanDate}
            </text>
          ) : null}
          <line
            x1={rightColCenterX - sigLineHalfW}
            y1={bottomMetaY}
            x2={rightColCenterX + sigLineHalfW}
            y2={bottomMetaY}
            stroke={palette.ruleStroke}
            strokeWidth={0.75}
          />
          <text
            x={rightColCenterX}
            y={bottomMetaY + 12}
            fill={palette.mutedFill}
            fontFamily={palette.metaFont}
            fontSize={7.5}
            fontWeight={600}
            letterSpacing={1.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            DATE
          </text>
        </g>
      </g>
    );
  };

  const renderHalfPageTwoUpSheet = () => {
    const midY = heightPt / 2;
    const centerGap = 28;
    const cardH = (innerH - centerGap) / 2;
    const topCardY = innerY;
    const bottomCardY = midY + centerGap / 2;

    return (
      <g>
        {/* Full-bleed paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Top Mini Certificate (Recipient 1) */}
        {renderHalfPageCard(topCardY, cardH, cleanRecipient1, 'top-certificate')}

        {/* Optional Dashed Horizontal Cut Guide at Exact Vertical Midpoint */}
        {showCutGuide ? (
          <g>
            <line
              x1={innerX - 10}
              y1={midY}
              x2={innerX + innerW + 10}
              y2={midY}
              stroke={palette.cutLineStroke}
              strokeWidth={0.85}
              strokeDasharray="5 4"
            />
            {/* Clean background mask behind CUT HERE label */}
            <rect
              x={centerX - 28}
              y={midY - 5}
              width={56}
              height={10}
              fill={palette.pageFill}
            />
            <text
              x={centerX}
              y={midY + 2.5}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={7}
              fontWeight={600}
              letterSpacing={1.2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              CUT HERE
            </text>
          </g>
        ) : null}

        {/* Bottom Mini Certificate (Recipient 2) */}
        {renderHalfPageCard(bottomCardY, cardH, cleanRecipient2, 'bottom-certificate')}

        {/* Conditional Free Watermark centered cleanly in the bottom sheet margin */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={heightPt - 18}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </g>
    );
  };

  const layoutLabel =
    layoutMode === 'half-page-2up' ? 'Half-Page 2-Up' : 'Full-Page';

  return (
    <div
      key={`${paper.id}-${layoutMode}`}
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${cleanTitle} (${layoutLabel} Ocean Award Certificate)`}
      >
        {layoutMode === 'half-page-2up'
          ? renderHalfPageTwoUpSheet()
          : renderFullPageCertificate()}
      </svg>
    </div>
  );
}
