// FriendlyTeaching.cl — Extra sidebar features (per-student opt-in)
//
// Features that live in a student's sidebar only when the teacher
// explicitly assigns them through "Assign Extra Sidebar Functions"
// (see /dashboard/teacher/assign/extras). The teacher writes to
// studentExtraFeatures/{uid}.enabled[] and the sidebar reads it live
// via useStudentExtraFeatures.
//
// Adding a new extra:
//   1. Append an entry below.
//   2. If the entry needs a new route, wire the route separately.
//   3. The assign page and the student sidebar both pick it up with
//      no further changes.

import type { LucideIcon } from 'lucide-react';
import { Sparkles } from 'lucide-react';

export interface ExtraSidebarFeature {
  /** Stable slug — never rename once published; it's what Firestore stores. */
  id:            string;
  /** Label shown in the student sidebar and in the teacher's assign grid. */
  label:         string;
  /** Route the sidebar link opens. */
  href:          string;
  /** lucide-react icon component. */
  icon:          LucideIcon;
  /** Tailwind bg class for the icon tile. */
  iconBg:        string;
  /** Tailwind text class for the icon glyph. */
  iconColor:     string;
  /** One-line pitch the teacher sees when deciding whether to enable. */
  description:   string;
  /** The href of the STUDENT_NAV entry this feature should sit directly
   *  after — keeps the sidebar order predictable regardless of ordering
   *  of writes. If anchor isn't found, the feature is appended at the
   *  end of the main nav block. */
  insertAfter:   string;
}

export const EXTRA_SIDEBAR_FEATURES: ExtraSidebarFeature[] = [
  {
    id:          'vocab-review',
    label:       'Review (SRS)',
    href:        '/dashboard/student/review',
    icon:        Sparkles,
    iconBg:      'bg-purple-100',
    iconColor:   'text-purple-600',
    description: 'Spaced-repetition vocab review (IELTS Academic + General English pools, FSRS-scheduled, with a fill-in-the-blank follow-up on each session).',
    insertAfter: '/dashboard/student/practice',
  },
  // ─── Add future extras here (ETA speaking simulator, custom …) ───
];

/** Lookup helper. Returns undefined if the id isn't a known feature. */
export function findExtraFeature(id: string): ExtraSidebarFeature | undefined {
  return EXTRA_SIDEBAR_FEATURES.find(f => f.id === id);
}
