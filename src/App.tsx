import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  OceanCertificateCanvas,
  THEME_OPTIONS,
} from './components/OceanCertificateCanvas';
import type {
  CertificateLayoutMode,
  HostContext,
  HostTier,
  OceanBadgeId,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'ocean-award-certificate-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

interface CertificateFormState extends Record<string, unknown> {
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
  paperSize: PaperSize;
  themeId: ThemeId;
}

const DEFAULT_FORM_STATE: CertificateFormState = {
  awardTitle: 'Ocean Star Award',
  awardSubtitle: 'Certificate of Achievement',
  recipientName: 'Maya Lin',
  secondRecipientName: 'Noah Parker',
  citation:
    'For diving into new books with curiosity, helping classmates, and making big waves in reading this month.',
  presenterName: 'Ms. Hannah Brooks · Grade 3',
  awardDate: 'May 15, 2026',
  layoutMode: 'full-page',
  badgeId: 'whale',
  showSeal: true,
  showCutGuide: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

interface ClassroomPreset {
  id: string;
  label: string;
  awardTitle: string;
  awardSubtitle: string;
  citation: string;
  badgeId: OceanBadgeId;
}

const CLASSROOM_PRESETS: ClassroomPreset[] = [
  {
    id: 'reading-star',
    label: 'Reading Star',
    awardTitle: 'Ocean Reading Star',
    awardSubtitle: 'Certificate of Achievement',
    citation:
      'For diving into new books with curiosity, helping classmates, and making big waves in reading this month.',
    badgeId: 'whale',
  },
  {
    id: 'swim-champ',
    label: 'Swim Champ',
    awardTitle: 'Super Swimmer Award',
    awardSubtitle: 'Certificate of Completion',
    citation:
      'For showing courage in the water, practicing every stroke with a smile, and completing swim level milestones.',
    badgeId: 'starfish',
  },
  {
    id: 'kindness-hero',
    label: 'Kindness Hero',
    awardTitle: 'Wave of Kindness Award',
    awardSubtitle: 'Classroom Citizen Honor',
    citation:
      'For lifting up classmates every day with patience, teamwork, and a thoughtful spirit across our classroom.',
    badgeId: 'seashell',
  },
  {
    id: 'class-explorer',
    label: 'Class Explorer',
    awardTitle: 'Steady Explorer Award',
    awardSubtitle: 'Certificate of Recognition',
    citation:
      'For staying focused through every challenge, asking thoughtful questions, and leading by great example.',
    badgeId: 'anchor',
  },
];

interface BadgeOption {
  id: OceanBadgeId;
  label: string;
}

const BADGE_OPTIONS: BadgeOption[] = [
  { id: 'whale', label: 'Whale' },
  { id: 'starfish', label: 'Starfish' },
  { id: 'anchor', label: 'Anchor' },
  { id: 'seashell', label: 'Seashell' },
];

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_BADGE_IDS = new Set<OceanBadgeId>(BADGE_OPTIONS.map((option) => option.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: CertificateFormState
): CertificateFormState {
  const awardTitle =
    typeof raw.awardTitle === 'string'
      ? raw.awardTitle.slice(0, 48)
      : defaults.awardTitle;
  const awardSubtitle =
    typeof raw.awardSubtitle === 'string'
      ? raw.awardSubtitle.slice(0, 48)
      : defaults.awardSubtitle;
  const recipientName =
    typeof raw.recipientName === 'string'
      ? raw.recipientName.slice(0, 44)
      : defaults.recipientName;
  const secondRecipientName =
    typeof raw.secondRecipientName === 'string'
      ? raw.secondRecipientName.slice(0, 44)
      : defaults.secondRecipientName;
  const citation =
    typeof raw.citation === 'string' ? raw.citation.slice(0, 160) : defaults.citation;
  const presenterName =
    typeof raw.presenterName === 'string'
      ? raw.presenterName.slice(0, 44)
      : defaults.presenterName;
  const awardDate =
    typeof raw.awardDate === 'string' ? raw.awardDate.slice(0, 28) : defaults.awardDate;
  const layoutMode: CertificateLayoutMode =
    raw.layoutMode === 'full-page' || raw.layoutMode === 'half-page-2up'
      ? raw.layoutMode
      : defaults.layoutMode;
  const badgeId: OceanBadgeId =
    typeof raw.badgeId === 'string' && VALID_BADGE_IDS.has(raw.badgeId as OceanBadgeId)
      ? (raw.badgeId as OceanBadgeId)
      : defaults.badgeId;
  const showSeal = typeof raw.showSeal === 'boolean' ? raw.showSeal : defaults.showSeal;
  const showCutGuide =
    typeof raw.showCutGuide === 'boolean' ? raw.showCutGuide : defaults.showCutGuide;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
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
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string, rawRecipient: string): string {
  const combined = rawRecipient.trim()
    ? `${rawTitle.trim()} ${rawRecipient.trim()}`
    : rawTitle.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

function BadgeMiniGlyph({ id }: { id: OceanBadgeId }) {
  return (
    <svg
      viewBox="-24 -24 48 48"
      width="20"
      height="20"
      aria-hidden="true"
      className="shrink-0"
    >
      {id === 'whale' ? (
        <g>
          <path
            d="M 4 -12 C 3 -17 0 -19 -3 -18 M 4 -12 C 5 -17 8 -19 11 -18"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <path
            d="M 16 4 C 17 -4 12 -10 2 -10 C -6 -10 -10 -3 -13 3 C -16 -1 -19 -4 -21 -3 C -20 1 -18 4 -15 5 C -18 6 -20 9 -19 12 C -16 12 -13 9 -10 7 C -5 9 4 9 11 9 C 15 9 16 7 16 4 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <circle cx={9} cy={0} r={1.8} fill="currentColor" />
        </g>
      ) : id === 'starfish' ? (
        <polygon
          points="0,-18 4.4,-6 17.5,-5.7 7,2.3 10.8,14.8 0,7.3 -10.8,14.8 -7,2.3 -17.5,-5.7 -4.4,-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      ) : id === 'anchor' ? (
        <g>
          <circle
            cx={0}
            cy={-14}
            r={3.8}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
          />
          <line
            x1={0}
            y1={-10}
            x2={0}
            y2={15}
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <line
            x1={-9}
            y1={-5.5}
            x2={9}
            y2={-5.5}
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <path
            d="M -14 5 C -13 13 -6 16.5 0 15.5 C 6 16.5 13 13 14 5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          <path
            d="M -5 15 L 5 15 L 6.8 11 C 14 9 18.5 3 17.5 -4 C 16.5 -9 12.5 -12.5 8 -13.5 C 4.5 -16.5 -4.5 -16.5 -8 -13.5 C -12.5 -12.5 -16.5 -9 -17.5 -4 C -18.5 3 -14 9 -6.8 11 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <line
            x1={0}
            y1={11}
            x2={0}
            y2={-14.5}
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <line
            x1={-1.5}
            y1={11}
            x2={-8}
            y2={-12}
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <line
            x1={1.5}
            y1={11}
            x2={8}
            y2={-12}
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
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
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof CertificateFormState>(field: K, value: CertificateFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Certificate reset',
      detail: 'Restored default classroom wording, Full Page layout, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const handleApplyPreset = useCallback(
    (preset: ClassroomPreset) => {
      setFormState((prev) => ({
        ...prev,
        awardTitle: preset.awardTitle,
        awardSubtitle: preset.awardSubtitle,
        citation: preset.citation,
        badgeId: preset.badgeId,
      }));
    },
    [setFormState]
  );

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(awardTitle, recipientName);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector certificate for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Certificate Content */}
      <section aria-labelledby="section-content" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Certificate Content
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Quick Classroom Presets */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Quick Classroom Presets
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {CLASSROOM_PRESETS.map((preset) => {
              const isActive =
                awardTitle === preset.awardTitle && badgeId === preset.badgeId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg border text-xs font-medium text-left transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="award-title" className="text-xs font-medium text-slate-700">
              Award Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {awardTitle.length}/48
            </span>
          </div>
          <input
            id="award-title"
            type="text"
            value={awardTitle}
            maxLength={48}
            onChange={(e) => updateFormField('awardTitle', e.target.value)}
            placeholder="Ocean Star Award"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="award-subtitle" className="text-xs font-medium text-slate-700">
              Subtitle Kicker
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {awardSubtitle.length}/48
            </span>
          </div>
          <input
            id="award-subtitle"
            type="text"
            value={awardSubtitle}
            maxLength={48}
            onChange={(e) => updateFormField('awardSubtitle', e.target.value)}
            placeholder="Certificate of Achievement"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="recipient-name" className="text-xs font-medium text-slate-700">
              {layoutMode === 'half-page-2up' ? 'Recipient 1 (Top)' : 'Recipient Name'}
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {recipientName.length}/44
            </span>
          </div>
          <input
            id="recipient-name"
            type="text"
            value={recipientName}
            maxLength={44}
            onChange={(e) => updateFormField('recipientName', e.target.value)}
            placeholder="Leave blank for a handwriting line"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {layoutMode === 'half-page-2up' ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="second-recipient-name"
                className="text-xs font-medium text-slate-700"
              >
                Recipient 2 (Bottom)
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {secondRecipientName.length}/44
              </span>
            </div>
            <input
              id="second-recipient-name"
              type="text"
              value={secondRecipientName}
              maxLength={44}
              onChange={(e) => updateFormField('secondRecipientName', e.target.value)}
              placeholder="Leave blank for a handwriting line"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>
        ) : null}

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="award-citation" className="text-xs font-medium text-slate-700">
              Achievement Message
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {citation.length}/160
            </span>
          </div>
          <textarea
            id="award-citation"
            rows={3}
            value={citation}
            maxLength={160}
            onChange={(e) => updateFormField('citation', e.target.value)}
            placeholder="Describe the milestone or achievement..."
            className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-none leading-snug"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="presenter-name" className="text-xs font-medium text-slate-700">
                Presented By
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {presenterName.length}/44
              </span>
            </div>
            <input
              id="presenter-name"
              type="text"
              value={presenterName}
              maxLength={44}
              onChange={(e) => updateFormField('presenterName', e.target.value)}
              placeholder="Teacher or coach"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="award-date" className="text-xs font-medium text-slate-700">
                Date
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {awardDate.length}/28
              </span>
            </div>
            <input
              id="award-date"
              type="text"
              value={awardDate}
              maxLength={28}
              onChange={(e) => updateFormField('awardDate', e.target.value)}
              placeholder="May 15, 2026"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Layout & Ocean Badge */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            2. Layout &amp; Ocean Badge
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            {layoutMode === 'half-page-2up' ? '2 per sheet' : '1 per sheet'}
          </span>
        </div>

        {/* Sheet Layout Segmented Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Sheet Layout</span>
          <div
            role="radiogroup"
            aria-label="Sheet layout"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: 'full-page', label: 'Full Page (1-Up)' },
                { id: 'half-page-2up', label: 'Half-Page (2-Up)' },
              ] as const
            ).map((option) => {
              const isSelected = layoutMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('layoutMode', option.id)}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ocean Emblem Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Ocean Badge</span>
          <div
            role="radiogroup"
            aria-label="Ocean badge emblem"
            className="grid grid-cols-2 gap-2"
          >
            {BADGE_OPTIONS.map((option) => {
              const isSelected = badgeId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('badgeId', option.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-xl border-2 text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <BadgeMiniGlyph id={option.id} />
                  <span className="whitespace-nowrap">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Certificate Elements */}
        <div className="space-y-2 pt-0.5">
          <label className="flex items-center justify-between gap-3 py-1 cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-700">
              Show circular ocean seal
            </span>
            <input
              type="checkbox"
              checked={showSeal}
              onChange={(e) => updateFormField('showSeal', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>

          {layoutMode === 'half-page-2up' ? (
            <label className="flex items-center justify-between gap-3 py-1 cursor-pointer select-none">
              <span className="text-xs font-medium text-slate-700">
                Show dashed 2-up cut guide
              </span>
              <input
                type="checkbox"
                checked={showCutGuide}
                onChange={(e) => updateFormField('showCutGuide', e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
            </label>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          certificate borders, waves, and 2-up trim guides stay true to scale.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Frame-Ready Cardstock
          </strong>
          Matte white or soft ivory cardstock (65–110 lb) keeps colors crisp and gives students a
          sturdy keepsake—use Ink Saver for fast classroom batches on plain paper.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Easy 2-Up Trimming
          </strong>
          In Half-Page (2-Up) mode, slice along the centered dashed guide at 5.5 in (US Letter) or
          148.5 mm (A4) for two equal mini awards per sheet.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Ocean Award Certificate Maker"
      toolSubtitle="Customize recipients, award text, ocean badges & layouts"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <OceanCertificateCanvas
          awardTitle={awardTitle}
          awardSubtitle={awardSubtitle}
          recipientName={recipientName}
          secondRecipientName={secondRecipientName}
          citation={citation}
          presenterName={presenterName}
          awardDate={awardDate}
          layoutMode={layoutMode}
          badgeId={badgeId}
          showSeal={showSeal}
          showCutGuide={showCutGuide}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
