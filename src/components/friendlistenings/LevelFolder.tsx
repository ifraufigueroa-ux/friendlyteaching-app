// FriendlyTeaching.cl — shared Friendlistenings LevelFolder.
//
// Manila-folder-style chrome for a CEFR-level section of the
// Friendlistenings library. Used by both the student library
// (/dashboard/student/listenings) and the teacher catalog
// (/dashboard/teacher/listenings) so the two views stay visually
// in sync.
//
// Chrome: a coloured tab on top with the level badge + name, then the
// folder body with a soft gradient matching the level theme, an
// overlapping emoji stack (file-stack feel), a progress bar + sublabel,
// and a chevron that rotates when open. Clicking the tab or the header
// toggles open/closed. The actual lesson grid slots in through
// `children` so the per-view card layout stays with the caller.
'use client';
import { ChevronDown } from 'lucide-react';
import type { FLLevel } from '@/types/friendlistenings';

// CEFR ladder for ordering the level sections. 'A0' and 'C2' are not
// authored yet but included so any future addition shows up in order.
export const LEVEL_ORDER: Record<string, number> = {
  A0: 0, A1: 1, A2: 2, B1: 3, 'B1+': 4, B2: 5, 'B2+': 6, C1: 7, C2: 8,
};
export const LEVEL_SEQUENCE: FLLevel[] = ['A1', 'A2', 'B1', 'B1+', 'B2', 'B2+', 'C1', 'C2'];

export interface LevelTheme {
  pill:     string;
  accent:   string;
  gradient: string;
  label:    string;
}

// Per-level palette. Level pill uses the FG on an alpha-washed BG;
// section header uses the heavier accent for visual grouping.
export const LEVEL_THEME: Record<string, LevelTheme> = {
  A1:    { pill: 'bg-blue-100 text-blue-700',           accent: '#60A5FA', gradient: 'from-blue-50 to-white',          label: 'Starter'       },
  A2:    { pill: 'bg-sky-100 text-sky-700',             accent: '#38BDF8', gradient: 'from-sky-50 to-white',           label: 'Elementary'    },
  B1:    { pill: 'bg-green-100 text-green-700',         accent: '#34D399', gradient: 'from-green-50 to-white',         label: 'Intermediate'  },
  'B1+': { pill: 'bg-emerald-100 text-emerald-700',     accent: '#10B981', gradient: 'from-emerald-50 to-white',       label: 'Intermediate+' },
  B2:    { pill: 'bg-amber-100 text-amber-700',         accent: '#F59E0B', gradient: 'from-amber-50 to-white',         label: 'Upper-intermediate' },
  'B2+': { pill: 'bg-orange-100 text-orange-700',       accent: '#F97316', gradient: 'from-orange-50 to-white',        label: 'Advanced-lite' },
  C1:    { pill: 'bg-purple-100 text-purple-700',       accent: '#A78BFA', gradient: 'from-purple-50 to-white',        label: 'Advanced'      },
  C2:    { pill: 'bg-fuchsia-100 text-fuchsia-700',     accent: '#D946EF', gradient: 'from-fuchsia-50 to-white',       label: 'Mastery'       },
};

export function getLevelTheme(level: string): LevelTheme {
  return LEVEL_THEME[level] ?? { pill: 'bg-gray-100 text-gray-600', accent: '#9CA3AF', gradient: 'from-gray-50 to-white', label: '' };
}

export function LevelFolder({
  level,
  theme,
  count,
  doneCount,
  inProgressCount,
  previews,
  isOpen,
  onToggle,
  // Sublabel override — teacher view uses this to replace the student's
  // "X completed · Y in progress · Z to start" with "X audio ready ·
  // Y assigned · Z to prep". Optional; defaults to the student wording.
  sublabel,
  // Right-hand count label on the tab — defaults to "N lessons · M done",
  // but the teacher view can replace it with "N lessons · M with audio".
  topRightLabel,
  // Whether to render the progress bar + percentage. Student view
  // benefits from it (actual progress). Teacher view saturates at 100%
  // and the bar is just noise, so it passes false.
  showProgress = true,
  children,
}: {
  level:            string;
  theme:            LevelTheme;
  count:            number;
  doneCount:        number;
  inProgressCount:  number;
  /** Small lesson icons for the closed folder. */
  previews:         React.ReactNode[];
  isOpen:           boolean;
  onToggle:         () => void;
  sublabel?:        string;
  topRightLabel?:   string;
  showProgress?:    boolean;
  children:         React.ReactNode;
}) {
  const pct = count > 0 ? Math.round((doneCount / count) * 100) : 0;
  const defaultSublabel =
    `${doneCount} completed${inProgressCount > 0 ? ` · ${inProgressCount} in progress` : ''}` +
    ` · ${Math.max(0, count - doneCount - inProgressCount)} to start`;
  const defaultTopRight =
    `${count} ${count === 1 ? 'lesson' : 'lessons'}${doneCount > 0 ? ` · ${doneCount} done` : ''}`;

  return (
    <section aria-expanded={isOpen}>
      {/* Folder tab (manila-style) — sticks out above the body */}
      <div className="flex items-end">
        <button
          type="button"
          onClick={onToggle}
          className="group relative text-left pl-4 pr-6 py-2 rounded-t-2xl shadow-sm transition-colors"
          style={{ background: theme.accent }}
        >
          <div className="flex items-center gap-2.5 text-white">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] bg-white/25 px-2 py-0.5 rounded-full backdrop-blur-sm">
              {level}
            </span>
            <span className="font-serif text-sm font-bold leading-none">
              {theme.label || 'Lessons'}
            </span>
          </div>
          <div
            className="absolute -right-3 top-0 bottom-0 w-6"
            style={{ background: theme.accent, clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
            aria-hidden
          />
        </button>
        <span className="text-[10px] font-semibold text-[#7A7387] ml-auto mr-1 mb-1">
          {topRightLabel ?? defaultTopRight}
        </span>
      </div>

      {/* Folder body */}
      <div
        className="rounded-2xl rounded-tl-none shadow-sm border-2 overflow-hidden"
        style={{
          borderColor: `${theme.accent}44`,
          background: `linear-gradient(135deg, ${theme.accent}08, #ffffff 40%)`,
        }}
      >
        {/* Collapsed header: preview strip + progress + chevron */}
        <button
          type="button"
          onClick={onToggle}
          className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/50 transition-colors"
        >
          {/* Overlapping icon preview — like file stack */}
          <div className="flex -space-x-2 flex-shrink-0">
            {previews.map((e, i) => (
              <span
                key={i}
                className="w-9 h-9 rounded-xl bg-white border-2 flex items-center justify-center text-base shadow-sm overflow-hidden"
                style={{ borderColor: `${theme.accent}55`, zIndex: previews.length - i }}
                aria-hidden
              >
                {e}
              </span>
            ))}
          </div>

          <div className="flex-1 min-w-0">
            {showProgress && (
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-black/5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: theme.accent }}
                  />
                </div>
                <span className="text-[11px] font-black tabular-nums text-[#2E2A33]">{pct}%</span>
              </div>
            )}
            <p className={`text-[11px] text-[#7A7387] leading-tight ${showProgress ? 'mt-1' : ''}`}>
              {sublabel ?? defaultSublabel}
            </p>
          </div>

          <ChevronDown
            className={`w-5 h-5 flex-shrink-0 text-[#2E2A33] transition-transform ${isOpen ? 'rotate-180' : ''}`}
            strokeWidth={2.5}
            aria-hidden
          />
        </button>

        {/* Expanded content.
            Dropped the thin pt-1 that used to press content against the
            header, and gave the inner slot a soft white wash so lesson
            cards sitting on the level-tinted gradient read as "inside
            the folder" rather than as foreign objects competing with it. */}
        {isOpen && (
          <div
            className="px-4 pt-4 pb-5 border-t bg-white/60"
            style={{ borderColor: `${theme.accent}22` }}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
