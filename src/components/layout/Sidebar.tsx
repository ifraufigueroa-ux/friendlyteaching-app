// FriendlyTeaching.cl — Sidebar
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import {
  Home,
  GraduationCap,
  Users,
  ClipboardList,
  BookOpen,
  Download,
  FolderKanban,
  FileText,
  BarChart3,
  BookMarked,
  Ruler,
  Mail,
  Bell,
  CreditCard,
  UserPlus,
  LifeBuoy,
  Calendar,
  CalendarPlus,
  Flame,
  Trophy,
  ExternalLink,
  Smartphone,
  Activity,
  Medal,
  PenTool,
  ChevronLeft,
  ChevronRight,
  Music,
  Film,
  Headphones,
  Plane,
  Mic,
  Layers,
  Pencil,
  MessageSquare,
  Smile,
  Shuffle,
  ChevronDown,
  Wrench,
  Briefcase,
  Library as LibraryIcon,
  type LucideIcon,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { logOut } from '@/lib/firebase/auth';
import { useStudentHomework, useTeacherHomework } from '@/hooks/useHomework';
import { useStudents } from '@/hooks/useStudents';
import { usePlacementSessions } from '@/hooks/usePlacementSessions';
import { useCoworkAnnouncements } from '@/hooks/useCoworkAnnouncements';
import { useCoworkChatUnread } from '@/hooks/useCoworkChatUnread';
import { useCoworkChatSound } from '@/hooks/useCoworkChatSound';
import { useNewLeadsCount } from '@/hooks/useNewLeadsCount';
import { useStudentWeeklyIelts } from '@/hooks/useWeeklyIelts';
import { useStudentExtraFeatures } from '@/hooks/useStudentExtraFeatures';
import { EXTRA_SIDEBAR_FEATURES } from '@/lib/sidebar/extraFeatures';
import { useBillingAlerts } from '@/hooks/useBillingAlerts';

// ── Types ─────────────────────────────────────────────────────

type NavLink = {
  type: 'link';
  href: string;
  icon: LucideIcon;
  label: string;
  iconBg: string;
  iconColor: string;
  // Path a un PNG de /public/sidebar-icons/. Si está seteado, se
  // renderiza la imagen en lugar del icono lucide. Los iconos PNG
  // son ilustraciones del mascot cat con background de color ya
  // integrado — el iconBg queda de fallback para items sin imagen.
  iconImg?: string;
  // External shortcut (Ellii, Off2Class, Sounter…). When true the
  // render path uses a plain <a target="_blank"> and does not try to
  // compute an active state against the pathname.
  external?: boolean;
};
type NavGroup = {
  type: 'group';
  label: string;
  // Optional icon + tile colors. When present (teacher nav today),
  // the group header renders in the Fredoka/icon-tile style that
  // matches the Dashboard row. When absent (student nav), the header
  // keeps the older Fraunces-italic chapter label — same compact
  // divider feel the student side has always had.
  icon?: LucideIcon;
  iconBg?: string;
  iconColor?: string;
  // Path to a custom cat PNG in /public/sidebar-icons/. When present,
  // the group header renders that image instead of the Lucide icon —
  // the "cat for categories, pastel-lucide for functions" style the
  // teacher asked for 2026-12-18.
  iconImg?: string;
};
type NavItem = NavLink | NavGroup;

// ── Nav definitions ───────────────────────────────────────────

// Grouped by purpose, not by legacy "who owns this feature":
//   Students          → everything that watches or manages an alumno
//   Library           → ready-to-assign content (one row per content type)
//   Simulators        → launchers for mock exams / practice sessions
//   Classroom tools   → in-class instruments that are NOT content
//   Teaching flow     → planning + assigning + reviewing work
//   Operations        → schedule / money / leads / imports
//
// Library/Studio audit 2026-12-04: the previous Tools row fused four
// different ideas (content products, simulators, classroom utilities,
// external shortcuts). The split surfaces product libraries that used
// to only be reachable from inside the Tools page, and separates
// "launch a practice" (simulators) from "browse content" (library).
const TEACHER_NAV: NavItem[] = [
  { type: 'link', href: '/dashboard/teacher',                 icon: Home,          label: 'Dashboard',          iconBg: 'bg-violet-100',  iconColor: 'text-violet-600', iconImg: '/sidebar-icons/panel-principal.png' },

  { type: 'group', label: 'Students',        icon: Users,        iconBg: 'bg-sky-100',     iconColor: 'text-sky-600',    iconImg: '/sidebar-icons/estudiantes.png' },
  { type: 'link', href: '/dashboard/teacher/students',        icon: Users,         label: 'Roster',             iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },
  { type: 'link', href: '/dashboard/teacher/history',         icon: ClipboardList, label: 'Class History',      iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },
  { type: 'link', href: '/dashboard/teacher/monitoring',      icon: Activity,      label: 'Monitoring',         iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },
  { type: 'link', href: '/dashboard/teacher/progress',        icon: BarChart3,     label: 'Progress',           iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },
  { type: 'link', href: '/dashboard/teacher/word-of-day',     icon: BookMarked,    label: 'Word of the Day',    iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },
  { type: 'link', href: '/dashboard/teacher/placement',       icon: Ruler,         label: 'Placement Test',     iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },

  { type: 'group', label: 'Library',         icon: LibraryIcon,  iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', iconImg: '/sidebar-icons/lecciones.png' },
  { type: 'link', href: '/dashboard/teacher/lessons',         icon: BookOpen,      label: 'All Lessons',        iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' },
  { type: 'link', href: '/dashboard/teacher/music',           icon: Music,         label: 'Friendlyrics',       iconBg: 'bg-pink-100',    iconColor: 'text-pink-600' },
  { type: 'link', href: '/dashboard/teacher/friendlyflix',    icon: Film,          label: 'FriendlyFlix',       iconBg: 'bg-red-100',     iconColor: 'text-red-600' },
  { type: 'link', href: '/dashboard/teacher/texts',           icon: BookOpen,      label: 'FriendlyTales',      iconBg: 'bg-slate-100',   iconColor: 'text-slate-700' },
  { type: 'link', href: '/dashboard/teacher/listenings',      icon: Headphones,    label: 'Friendlistenings',   iconBg: 'bg-purple-100',  iconColor: 'text-purple-600' },
  { type: 'link', href: '/dashboard/teacher/writing',         icon: PenTool,       label: 'FriendlyWriting',    iconBg: 'bg-indigo-100',  iconColor: 'text-indigo-600' },
  { type: 'link', href: '/dashboard/teacher/toefl/lessons',   icon: GraduationCap, label: 'TOEFL Lessons',      iconBg: 'bg-violet-100',  iconColor: 'text-violet-600' },
  { type: 'link', href: '/ielts-lessons/listening-intro.html', icon: GraduationCap, label: 'IELTS Lessons',     iconBg: 'bg-rose-100',    iconColor: 'text-rose-600',   external: true },
  { type: 'link', href: '/dashboard/teacher/icao',            icon: Plane,         label: 'ICAO (Aviation)',    iconBg: 'bg-cyan-100',    iconColor: 'text-cyan-700' },

  { type: 'group', label: 'Simulators',      icon: Trophy,       iconBg: 'bg-rose-100',    iconColor: 'text-rose-600',   iconImg: '/sidebar-icons/placement-test.png' },
  { type: 'link', href: '/dashboard/teacher/ielts',           icon: Trophy,        label: 'IELTS Simulator',    iconBg: 'bg-rose-100',    iconColor: 'text-rose-600' },
  { type: 'link', href: '/dashboard/teacher/toefl',           icon: Trophy,        label: 'TOEFL Simulator',    iconBg: 'bg-violet-100',  iconColor: 'text-violet-600' },
  { type: 'link', href: '/dashboard/teacher/toefl/speaking-simulator', icon: Mic,  label: 'Speaking Simulator', iconBg: 'bg-amber-100',   iconColor: 'text-amber-600' },
  { type: 'link', href: '/dashboard/teacher/cue-cards',       icon: Layers,        label: 'Cue Cards',          iconBg: 'bg-teal-100',    iconColor: 'text-teal-600' },

  { type: 'group', label: 'Classroom tools', icon: Wrench,       iconBg: 'bg-slate-100',   iconColor: 'text-slate-600',  iconImg: '/sidebar-icons/herramientas.png' },
  { type: 'link', href: '/dashboard/teacher/tools/whiteboard',    icon: Pencil,         label: 'Whiteboard',       iconBg: 'bg-slate-100',    iconColor: 'text-slate-700' },
  { type: 'link', href: '/dashboard/teacher/tools/qa-simulator',  icon: MessageSquare,  label: 'Q&A Simulator',    iconBg: 'bg-sky-100',      iconColor: 'text-sky-700' },
  { type: 'link', href: '/dashboard/teacher/tools/tongue-twisters', icon: Smile,        label: 'Tongue Twisters',  iconBg: 'bg-orange-100',   iconColor: 'text-orange-600' },
  { type: 'link', href: '/dashboard/teacher/tools/random-topics', icon: Shuffle,        label: 'Random Topics',    iconBg: 'bg-fuchsia-100',  iconColor: 'text-fuchsia-600' },
  { type: 'link', href: '/dashboard/teacher/tools/random-topics-a2', icon: Shuffle,     label: 'Random Topics · A2', iconBg: 'bg-emerald-100',  iconColor: 'text-emerald-600' },
  { type: 'link', href: '/dashboard/teacher/tools/interview-atc', icon: Plane,          label: 'ATC Interview',      iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },

  { type: 'group', label: 'Teaching flow',   icon: FolderKanban, iconBg: 'bg-amber-100',   iconColor: 'text-amber-600',  iconImg: '/sidebar-icons/planner.png' },
  { type: 'link', href: '/dashboard/teacher/cowork',          icon: GraduationCap, label: 'Co-Work',            iconBg: 'bg-fuchsia-100', iconColor: 'text-fuchsia-600' },
  { type: 'link', href: '/dashboard/teacher/planner',         icon: FolderKanban,  label: 'Planner',            iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' },
  { type: 'link', href: '/dashboard/teacher/assign',          icon: UserPlus,      label: 'Assignments',        iconBg: 'bg-amber-100',   iconColor: 'text-amber-600' },
  { type: 'link', href: '/dashboard/teacher/homework',        icon: FileText,      label: 'Homework',           iconBg: 'bg-amber-100',   iconColor: 'text-amber-600' },
  { type: 'link', href: '/dashboard/teacher/reminders',       icon: Bell,          label: 'Reminders',          iconBg: 'bg-slate-100',   iconColor: 'text-slate-500' },

  { type: 'group', label: 'Operations',      icon: Briefcase,    iconBg: 'bg-fuchsia-100', iconColor: 'text-fuchsia-600', iconImg: '/sidebar-icons/facturacion.png' },
  { type: 'link', href: '/dashboard/teacher/schedule',        icon: Calendar,      label: 'Schedule',           iconBg: 'bg-sky-100',     iconColor: 'text-sky-600' },
  { type: 'link', href: '/dashboard/teacher/billing',         icon: CreditCard,    label: 'Billing',            iconBg: 'bg-slate-100',   iconColor: 'text-slate-500' },
  { type: 'link', href: '/dashboard/teacher/admin/leads',     icon: Mail,          label: 'Leads',              iconBg: 'bg-rose-100',    iconColor: 'text-rose-600' },
  { type: 'link', href: '/dashboard/teacher/bulk-upload',     icon: Download,      label: 'Import Lessons',     iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' },

  { type: 'group', label: 'Help',            icon: LifeBuoy,     iconBg: 'bg-teal-100',    iconColor: 'text-teal-600',   iconImg: '/sidebar-icons/tutoriales.png' },
  { type: 'link', href: '/dashboard/teacher/help',            icon: LifeBuoy,      label: 'Tutorials',          iconBg: 'bg-teal-100',    iconColor: 'text-teal-600' },
];

// Flat corporate nav (no section headers, no 'Master Account' row — the
// page you land on IS the Master Account, so the row was redundant).
// 'Panel Principal' is the primary row for /dashboard/corporate and
// takes the active state on load.
const CORPORATE_NAV: NavItem[] = [
  { type: 'link', href: '/dashboard/corporate',               icon: Home,         label: 'Panel Principal',  iconBg: 'bg-violet-100', iconColor: 'text-violet-600', iconImg: '/sidebar-icons/panel-principal.png' },
  { type: 'link', href: '/dashboard/corporate/students',      icon: Users,        label: 'Estudiantes',      iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', iconImg: '/sidebar-icons/corporate/estudiante.png' },
  { type: 'link', href: '/dashboard/corporate/attendance',    icon: ClipboardList,label: 'Asistencia',       iconBg: 'bg-violet-100', iconColor: 'text-violet-600', iconImg: '/sidebar-icons/corporate/asistencia.png' },
  { type: 'link', href: '/dashboard/corporate#historial',     icon: BarChart3,    label: 'Historial de clases', iconBg: 'bg-sky-100', iconColor: 'text-sky-600', iconImg: '/sidebar-icons/corporate/historial-clases.png' },
  { type: 'link', href: '/dashboard/teacher/help',            icon: LifeBuoy,     label: 'Tutoriales',       iconBg: 'bg-teal-100',   iconColor: 'text-teal-600',   iconImg: '/sidebar-icons/tutoriales.png' },
];

const STUDENT_NAV: NavItem[] = [
  { type: 'link', href: '/dashboard/student',             icon: Home,         label: 'Dashboard',           iconBg: 'bg-violet-100',  iconColor: 'text-violet-600', iconImg: '/sidebar-icons/panel-principal.png' },
  { type: 'group', label: 'Learning' },
  { type: 'link', href: '/dashboard/student/practice',          icon: Flame,        label: 'Daily Practice',      iconBg: 'bg-orange-100',  iconColor: 'text-orange-600' },
  // Vocab Review (SRS) is now an opt-in extra — teachers enable it per
  // student at /dashboard/teacher/assign/extras. It lands here via the
  // injection logic in studentNavWithWeeklyIelts below.
  { type: 'link', href: '/dashboard/student/word-of-the-day',   icon: PenTool,      label: 'Word of the Day',     iconBg: 'bg-fuchsia-100', iconColor: 'text-fuchsia-600' },
  { type: 'link', href: '/dashboard/student/lessons',           icon: BookOpen,     label: 'My Lessons',          iconBg: 'bg-violet-100',  iconColor: 'text-violet-600' },
  { type: 'link', href: '/dashboard/student/library',           icon: BookMarked,   label: 'Library',             iconBg: 'bg-rose-100',    iconColor: 'text-rose-600' },
  { type: 'group', label: 'My Classes' },
  { type: 'link', href: '/dashboard/student/schedule',    icon: Calendar,     label: 'Schedule',            iconBg: 'bg-sky-100',     iconColor: 'text-sky-600'    },
  { type: 'link', href: '/dashboard/student/book',        icon: CalendarPlus, label: 'Request Class',       iconBg: 'bg-sky-100',     iconColor: 'text-sky-600'    },
  { type: 'group', label: 'Tracking' },
  { type: 'link', href: '/dashboard/student/homework',    icon: FileText,     label: 'My Homework',         iconBg: 'bg-amber-100',   iconColor: 'text-amber-600'  },
  { type: 'link', href: '/dashboard/student/progress',    icon: BarChart3,    label: 'My Progress',         iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600'},
  { type: 'link', href: '/dashboard/student/badges',      icon: Medal,        label: 'My Badges',           iconBg: 'bg-amber-100',   iconColor: 'text-amber-600'  },
];

// Weekly IELTS slots in under Daily Practice in the Learning group,
// but only when the teacher has assigned it. We rebuild the array on
// demand so the condition stays close to the data.
//
// shortcuts: teacher-configured external platform links (Ellii,
// Off2Class, Sounter) that the student opens in a new tab. Appended
// AFTER the Tracking group so the shortcut section sits at the bottom
// of the sidebar, under My Progress.
function studentNavWithWeeklyIelts(
  hasAssignment: boolean,
  shortcuts: NavLink[],
  showInstall: boolean,
  extraFeatureIds: Set<string>,
): NavItem[] {
  const base: NavItem[] = [];
  for (const item of STUDENT_NAV) {
    base.push(item);
    if (hasAssignment && item.type === 'link' && item.href === '/dashboard/student/practice') {
      base.push({
        type: 'link',
        href: '/dashboard/student/weekly-ielts',
        icon: Trophy,
        label: 'Weekly IELTS',
        iconBg: 'bg-rose-100',
        iconColor: 'text-rose-600',
      });
    }
    // Inject per-student extras that anchor on this entry. The teacher
    // enables them at /dashboard/teacher/assign/extras; nothing lands
    // here if the uid has no entry in studentExtraFeatures.
    if (item.type === 'link') {
      for (const feat of EXTRA_SIDEBAR_FEATURES) {
        if (feat.insertAfter === item.href && extraFeatureIds.has(feat.id)) {
          base.push({
            type:      'link',
            href:      feat.href,
            icon:      feat.icon,
            label:     feat.label,
            iconBg:    feat.iconBg,
            iconColor: feat.iconColor,
          });
        }
      }
    }
  }
  if (shortcuts.length > 0) {
    base.push({ type: 'group', label: 'Shortcuts' });
    for (const s of shortcuts) base.push(s);
  }
  // Install-app entry lives only when the app isn't already running as
  // a PWA. Appended at the very bottom so it doesn't crowd the main
  // learning nav but is still a tap away.
  if (showInstall) {
    base.push({ type: 'group', label: 'App' });
    base.push({
      type: 'link',
      href: '/instalar',
      icon: Smartphone,
      label: 'Instalar app',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
    });
  }
  return base;
}

// Default landing URLs for each external platform — used when the
// teacher hasn't set a per-student link in studentData.platformLinks.
const SHORTCUT_FALLBACKS = {
  off2class: 'https://app.off2class.com/',
  ellii:     'https://ellii.com',
  sounter:   'https://sounter.com',
} as const;

function buildStudentShortcuts(links?: {
  off2class?: string;
  ellii?: string;
  sounter?: string;
}): NavLink[] {
  const normalise = (raw?: string, fallback?: string): string => {
    const v = (raw ?? '').trim();
    if (!v) return fallback ?? '';
    return /^https?:\/\//i.test(v) ? v : `https://${v}`;
  };
  return [
    {
      type: 'link',
      href: normalise(links?.ellii,     SHORTCUT_FALLBACKS.ellii),
      icon: ExternalLink,
      label: 'Ellii',
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600',
      external: true,
    },
    {
      type: 'link',
      href: normalise(links?.off2class, SHORTCUT_FALLBACKS.off2class),
      icon: ExternalLink,
      label: 'Off2Class',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      external: true,
    },
    {
      type: 'link',
      href: normalise(links?.sounter,   SHORTCUT_FALLBACKS.sounter),
      icon: ExternalLink,
      label: 'Sounter',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      external: true,
    },
  ];
}

// ── Badge hook ────────────────────────────────────────────────

function useNavBadges(role: string | null, uid: string): Map<string, number> {
  const studentHw  = useStudentHomework(role === 'student' ? uid : '');
  const teacherHw  = useTeacherHomework(role === 'teacher' ? uid : '');
  const { pendingStudents } = useStudents(role === 'teacher');
  const { sessions: placementSessions } = usePlacementSessions(role === 'teacher' ? uid : '');
  // Avisos + mensajes del COWORK sin leer — sólo mide para profes; los
  // hooks quedan ociosos para estudiantes porque el guard del componente
  // los desmonta al cambiar de rol.
  const { unreadCount: coworkAnnUnread } = useCoworkAnnouncements(role === 'teacher' ? uid : '');
  const coworkChatUnread = useCoworkChatUnread(role === 'teacher' ? uid : '');
  // Chime + title-blink al llegar un mensaje de otra persona. Montado aqui
  // porque el Sidebar vive en todo el shell del dashboard, asi suena el
  // aviso aunque el profe no este en /cowork.
  useCoworkChatSound(role === 'teacher' ? uid : '');
  const newLeads = useNewLeadsCount(role === 'teacher');
  // Students-with-completed-quota alert for the Billing row. Drives
  // the (N) badge so the teacher can see from any page that someone
  // finished their plan cycle and is ready to be billed.
  const { completedCount: completedPlans } = useBillingAlerts(role === 'teacher' ? uid : '');

  return useMemo(() => {
    const badges = new Map<string, number>();
    if (role === 'student') {
      const pending = studentHw.homework.filter(h => h.status === 'assigned' || h.status === 'pending').length;
      if (pending > 0) badges.set('/dashboard/student/homework', pending);
    }
    if (role === 'teacher') {
      const toReview = teacherHw.homework.filter(h => h.status === 'submitted').length;
      if (toReview > 0) badges.set('/dashboard/teacher/homework', toReview);
      if (pendingStudents.length > 0) badges.set('/dashboard/teacher/students', pendingStudents.length);
      const unlinked = placementSessions.filter(s => !s.linkedStudentId && s.status !== 'in_progress').length;
      if (unlinked > 0) badges.set('/dashboard/teacher/placement', unlinked);
      const coworkTotal = coworkAnnUnread + coworkChatUnread;
      if (coworkTotal > 0) badges.set('/dashboard/teacher/cowork', coworkTotal);
      if (newLeads > 0) badges.set('/dashboard/teacher/admin/leads', newLeads);
      if (completedPlans > 0) badges.set('/dashboard/teacher/billing', completedPlans);
    }
    return badges;
  }, [role, studentHw.homework, teacherHw.homework, pendingStudents, placementSessions, coworkAnnUnread, coworkChatUnread, newLeads, completedPlans]);
}

// ── Component ─────────────────────────────────────────────────

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { profile, role } = useAuthStore();
  const pathname = usePathname();

  // Fallback: authStore.profile puede quedar null tras montar (bug de
  // hidratación conocido). Suscribimos onAuthStateChanged directo para
  // tener siempre un uid válido — sin él, los hooks de badges (cowork,
  // homework, etc.) se quedan en 0 silenciosamente.
  const [authUid, setAuthUid] = useState<string>(() => auth.currentUser?.uid ?? '');
  useEffect(() => onAuthStateChanged(auth, (u) => setAuthUid(u?.uid ?? '')), []);
  const uid = profile?.uid || authUid;
  const firstName = profile?.fullName?.split(' ')[0] ?? '';
  const lastName  = profile?.fullName?.split(' ').slice(1).join(' ') ?? '';

  const navBadges = useNavBadges(role, uid);

  // Weekly IELTS lives in the student sidebar only while the teacher
  // has an active assignment for them. Hook runs for everyone but
  // bails fast when the uid is not a student.
  const { assignment: weeklyIeltsAssignment } = useStudentWeeklyIelts(role === 'student' ? uid : '');
  const { enabled: extraFeatureIds } = useStudentExtraFeatures(role === 'student' ? uid : null);

  // Each student may have per-platform URLs set by their teacher under
  // studentData.platformLinks. Empty / missing links fall back to the
  // vendor's landing page so the shortcut still works.
  const studentShortcuts = useMemo(
    () => role === 'student' ? buildStudentShortcuts(profile?.studentData?.platformLinks) : [],
    [role, profile?.studentData?.platformLinks],
  );

  // Hide the "Instalar app" row once the student is already running
  // the site as a PWA. Chrome/desktop exposes this via matchMedia,
  // iOS via navigator.standalone.
  const [isStandalone, setIsStandalone] = useState(false);
  useEffect(() => {
    const check = () => {
      const standalone =
        window.matchMedia?.('(display-mode: standalone)').matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true;
      setIsStandalone(!!standalone);
    };
    check();
    const mq = window.matchMedia?.('(display-mode: standalone)');
    mq?.addEventListener?.('change', check);
    return () => mq?.removeEventListener?.('change', check);
  }, []);

  const nav =
    role === 'teacher'   ? TEACHER_NAV
  : role === 'corporate' ? CORPORATE_NAV
                         : studentNavWithWeeklyIelts(!!weeklyIeltsAssignment, studentShortcuts, !isStandalone, extraFeatureIds);

  // Collapsible sidebar — student role only. Teacher and corporate
  // navs carry enough signal density that an icon-only view would
  // hurt more than help, so they keep their fixed width. The chosen
  // state persists per device in localStorage so a page change
  // doesn't re-expand the chrome.
  const canCollapse = role === 'student';
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    if (!canCollapse) return;
    try {
      if (localStorage.getItem('ft.sidebar.collapsed') === '1') setCollapsed(true);
    } catch { /* ignore */ }
  }, [canCollapse]);
  function toggleCollapsed() {
    setCollapsed((c) => {
      const next = !c;
      try { localStorage.setItem('ft.sidebar.collapsed', next ? '1' : '0'); } catch { /* ignore */ }
      return next;
    });
  }
  const isCollapsed = canCollapse && collapsed;

  // Per-group collapse — teacher-only. The student nav has few items
  // per group (Daily Practice / Word of the Day / My Lessons / Library
  // under Learning, etc.) so folding would hide more than it reveals;
  // students keep plain chapter labels. Corporate has no groups at
  // all. Teachers get the full fold/unfold machinery because their
  // nav grew past scannable length after the 2026-12-04 restructure.
  //
  // Default for teachers: every group starts COLLAPSED on a first
  // visit. Most teachers only need two or three sections open at a
  // time; the default flips the burden so they open what they need,
  // and localStorage persists the state from then on.
  const canCollapseGroups = role === 'teacher';
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const groupsStorageKey = canCollapseGroups ? `ft.sidebar.groups.${role}` : null;
  useEffect(() => {
    if (!groupsStorageKey) return;
    try {
      const raw = localStorage.getItem(groupsStorageKey);
      if (raw !== null) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          setCollapsedGroups(new Set(arr.filter((x): x is string => typeof x === 'string')));
        }
        return;
      }
      // First visit for this teacher → collapse every group in the
      // current nav. Groups added later by conditional branches
      // (Shortcuts when the teacher sets platform links, App when
      // not running as PWA) will appear expanded, which is fine —
      // they'll be rare and the user can fold them on demand.
      const initial = new Set<string>();
      for (const item of nav) {
        if (item.type === 'group') initial.add(item.label);
      }
      setCollapsedGroups(initial);
    } catch { /* ignore malformed state */ }
    // We only read the storage once per role; `nav` is intentionally
    // omitted from deps so we don't re-collapse groups every time
    // the nav array shape changes (weeklyIelts, install prompt, …).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupsStorageKey]);
  // Accordion behaviour (teacher request 2026-12-18): opening one group
  // collapses every other group. Clicking an already-open group closes
  // it, leaving no group open. Every nav group in `nav` is enumerated
  // so late-added sections (Shortcuts, App) participate too.
  function toggleGroup(label: string) {
    setCollapsedGroups((prev) => {
      const wasOpen = !prev.has(label);
      const next = new Set<string>();
      for (const item of nav) {
        if (item.type === 'group') next.add(item.label);
      }
      if (!wasOpen) next.delete(label);
      if (groupsStorageKey) {
        try { localStorage.setItem(groupsStorageKey, JSON.stringify([...next])); }
        catch { /* ignore */ }
      }
      return next;
    });
  }

  async function handleLogout() {
    await logOut();
    window.location.href = '/';
  }

  return (
    <aside className={`relative ${
      role === 'corporate' ? 'w-72 bg-[#F6EEFF] border-[#E8D5F0]'
      : isCollapsed       ? 'w-16 bg-white border-gray-100'
                          : 'w-64 bg-white border-gray-100'
    } flex-shrink-0 flex flex-col h-full border-r shadow-[2px_0_16px_rgba(90,61,122,0.06)] transition-[width] duration-200`}>

      {/* Collapse toggle — student only, desktop only. Sits as a tab
          on the right edge so it stays reachable in both states
          without cluttering the brand row. The hamburger on mobile
          already handles the overlay there. */}
      {canCollapse && (
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden md:flex absolute -right-3 top-6 z-10 w-6 h-6 rounded-full bg-white border border-[#E5D9F2] text-[#845ec2] hover:bg-[#F3EEFC] hover:border-[#D0BDF4] shadow-sm items-center justify-center transition-colors"
        >
          {isCollapsed
            ? <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            : <ChevronLeft  className="w-3.5 h-3.5" strokeWidth={2.5} />}
        </button>
      )}

      {/* ── Brand ───────────────────────────────────────────── */}
      <div className={`${isCollapsed ? 'px-2 pt-5 pb-4' : 'px-5 pt-6 pb-5'}`}>
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-10 h-10 rounded-2xl overflow-hidden shadow-md flex-shrink-0 ring-2 ring-[#C8A8DC]/30">
            <Image src="/logo-friendlyteaching.jpg" alt="FT" width={40} height={40} className="object-cover w-full h-full" />
          </div>
          {!isCollapsed && (
            <div>
              {/* Brand uses Fraunces (serif) with the SOFT axis for a warm,
                  editorial logotype feel — sans here read as generic. */}
              <p
                className="font-serif text-base font-semibold text-[#3D1F6B] leading-none tracking-tight"
                style={{ fontVariationSettings: '"SOFT" 60' }}
              >
                FriendlyTeaching
              </p>
              <p className="text-[10px] font-medium text-[#C8A8DC] tracking-[0.2em] mt-0.5">.cl</p>
            </div>
          )}
        </div>
      </div>

      {/* ── User card ───────────────────────────────────────── */}
      <div className={`${isCollapsed ? 'mx-2 mb-3 rounded-xl bg-gradient-to-br from-[#F5EEFF] to-[#E6DAFF] p-1.5 border border-[#DDD0F5]' : 'mx-3 mb-4 rounded-2xl bg-gradient-to-br from-[#F5EEFF] via-[#EDE5FF] to-[#E6DAFF] px-4 py-3 border border-[#DDD0F5]'}`}>
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div className={`${isCollapsed ? 'w-9 h-9' : 'w-10 h-10'} rounded-xl bg-gradient-to-br from-[#7B5EA7] to-[#5A3D7A] flex items-center justify-center text-base font-bold text-white shadow-md flex-shrink-0 select-none`}
               title={isCollapsed ? `${firstName} ${lastName}` : undefined}>
            {firstName[0]?.toUpperCase() ?? '?'}
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <p
                className="font-serif text-[15px] font-semibold text-[#3D1F6B] leading-tight truncate"
                style={{ fontVariationSettings: '"SOFT" 50' }}
              >
                {firstName} {lastName}
              </p>
              <span className={`inline-block mt-0.5 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                role === 'teacher'
                  ? 'bg-[#5A3D7A] text-white'
                : role === 'corporate'
                  ? 'bg-[#F59E0B] text-white'
                  : 'bg-[#D4EDDA] text-[#2E7D4F]'
              }`}>
                {role === 'teacher' ? 'Teacher' : role === 'corporate' ? 'Corporate' : 'Student'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Navigation ──────────────────────────────────────── */}
      {/* Corporate role gets a chunkier, more illustrated nav to match the
          Carolina/Skechers mockups — bigger mascot tiles, generous spacing,
          softer rounded cards. Teacher/student keep the compact look. */}
      <nav className={`flex-1 ${isCollapsed ? 'px-2' : 'px-3'} pb-4 overflow-y-auto ${role === 'corporate' ? 'space-y-1.5 pt-2' : 'space-y-0.5'}`}>
        {(() => {
          // Walk nav as a list, tracking which group each link belongs
          // to so we can skip children of a collapsed group. A plain
          // `.map` would need either a pre-processed [{group, items}]
          // or a backwards lookup per link; the explicit for-loop is
          // simpler and runs once per render.
          const out: React.ReactNode[] = [];
          let currentGroup = '';
          for (let i = 0; i < nav.length; i++) {
            const item = nav[i];

            if (item.type === 'group') {
              currentGroup = item.label;

              // Whole-sidebar collapsed (student w-16) replaces
              // chapter labels with a thin divider — no space for text
              // and no space for a toggle either.
              if (isCollapsed) {
                out.push(<div key={`group-${i}`} className="my-2 mx-auto h-px w-6 bg-[#E5D9F2]" />);
                continue;
              }

              const folded = collapsedGroups.has(item.label);
              // Three flavours for group headers:
              //  · teacher nav (icons, collapsible) → Fredoka + icon
              //    tile + chevron, same font family as the Dashboard
              //    row. Clicking folds/unfolds its items.
              //  · student nav (no icons, NOT collapsible) → the
              //    original Fraunces-italic chapter label, no chevron.
              //    Student groups are short enough that folding would
              //    hide more than it reveals.
              //  · corporate has no groups so neither branch runs.
              if (canCollapseGroups && (item.icon || item.iconImg)) {
                const GroupIcon = item.icon;
                out.push(
                  <button
                    key={`group-${i}`}
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    aria-expanded={!folded}
                    className="w-full group mt-2 flex items-center gap-3 px-3 py-2 rounded-xl font-fun text-[13px] font-semibold tracking-tight text-[#9B7CB8] hover:bg-[#f8f4fe] hover:text-[#5A3D7A] transition-all select-none"
                  >
                    {item.iconImg ? (
                      // Cat PNG — bare, no pastel tile. Larger so the
                      // category rows read as the visual anchors; links
                      // below keep their small pastel-tile Lucide icons.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.iconImg}
                        alt=""
                        aria-hidden
                        className="w-8 h-8 flex-shrink-0 object-contain transition-transform duration-150 group-hover:scale-105"
                      />
                    ) : GroupIcon ? (
                      <span className={`w-6 h-6 rounded-lg ${item.iconBg ?? 'bg-violet-100'} ${item.iconColor ?? 'text-violet-600'} flex items-center justify-center flex-shrink-0 transition-transform duration-150 group-hover:scale-105`}>
                        <GroupIcon className="w-3.5 h-3.5" strokeWidth={2.25} />
                      </span>
                    ) : null}
                    <span className="flex-1 truncate text-left">{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#9B7CB8] group-hover:text-[#5A3D7A] transition-transform ${folded ? '-rotate-90' : ''}`}
                      strokeWidth={2.5}
                    />
                  </button>,
                );
              } else {
                out.push(
                  <p
                    key={`group-${i}`}
                    className="font-serif italic pt-4 pb-1.5 px-3 text-[13px] font-medium text-[#9B7CB8] select-none leading-none"
                    style={{ fontVariationSettings: '"SOFT" 70' }}
                  >
                    {item.label}
                  </p>,
                );
              }
              continue;
            }

            // item is a link. Skip it when its containing group is
            // folded — teacher-only; for students groups are not
            // collapsible so every link always renders. Whole-sidebar
            // collapse (student w-16) already hides labels so the
            // per-group state doesn't apply there either.
            if (canCollapseGroups && !isCollapsed && currentGroup && collapsedGroups.has(currentGroup)) continue;

            const { href, icon: Icon, label, iconBg, iconColor, iconImg, external } = item;
            const isActive = !external && (
              pathname === href || (
                href !== '/dashboard/teacher' && href !== '/dashboard/student' && pathname.startsWith(href)
              )
            );
            const badge = navBadges.get(href) ?? 0;
            const corporate = role === 'corporate';
            // External shortcuts open in a new tab and don't use Next
            // routing; internal links still go through next/link.
            const LinkEl: React.ElementType = external ? 'a' : Link;
            const linkExtraProps = external
              ? { target: '_blank' as const, rel: 'noopener noreferrer' }
              : {};

            out.push(
              <LinkEl
                key={`${label}-${href}`}
                href={href}
                onClick={onNavigate}
                title={isCollapsed ? label : undefined}
                {...linkExtraProps}
                className={`group relative flex items-center transition-all duration-150 ${
                  corporate
                    ? `gap-4 px-3 py-2.5 rounded-2xl text-[15px] font-semibold ${
                        isActive
                          ? 'bg-white text-[#3D1F6B] shadow-[0_6px_18px_-6px_rgba(90,61,122,0.25)] ring-1 ring-[#E8D5F0]'
                          : 'text-[#5A3D7A]/80 hover:bg-white/55 hover:text-[#3D1F6B]'
                      }`
                    /* Nav labels use font-fun (Fredoka) so each row reads as
                       a game-menu quest rather than a generic CRM link. */
                    : `${isCollapsed ? 'justify-center px-0 py-2' : 'gap-3 px-3 py-2.5'} rounded-xl font-fun text-[14px] tracking-tight ${
                        isActive
                          ? 'bg-[#F0E5FF] text-[#3D1F6B] font-bold'
                          : 'text-[#6b5f7a] font-semibold hover:bg-[#f8f4fe] hover:text-[#5A3D7A]'
                      }`
                }`}
              >
                {/* Active left accent bar — teacher/student only; the
                    corporate active state is a floating white card
                    instead. Hidden in whole-sidebar-collapsed mode so
                    the thin aside doesn't lose icon centering. */}
                {isActive && !corporate && !isCollapsed && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-[#5A3D7A]" />
                )}

                {/* Icon container — usa imagen si iconImg está seteado,
                    sino renderiza el icono lucide. */}
                {iconImg ? (
                  <span className={`${corporate ? 'w-14 h-14 rounded-2xl' : 'w-8 h-8 rounded-lg'} overflow-hidden flex-shrink-0 transition-all duration-150 ${
                    isActive
                      ? corporate ? 'shadow-sm' : 'ring-2 ring-[#5A3D7A] scale-105 shadow-sm'
                      : corporate ? 'group-hover:scale-105' : 'group-hover:scale-105 group-hover:ring-1 group-hover:ring-[#C8A8DC]'
                  }`}>
                    <Image src={iconImg} alt="" width={corporate ? 56 : 32} height={corporate ? 56 : 32} className="w-full h-full object-cover scale-[1.35]" />
                  </span>
                ) : (
                  <span className={`${corporate ? 'w-14 h-14 rounded-2xl' : 'w-7 h-7 rounded-lg'} flex items-center justify-center flex-shrink-0 transition-transform duration-150 ${
                    isActive ? 'bg-[#5A3D7A] text-white shadow-sm scale-105' : `${iconBg} ${iconColor} group-hover:scale-105`
                  }`}>
                    <Icon className={corporate ? 'w-5 h-5' : 'w-4 h-4'} strokeWidth={2.25} />
                  </span>
                )}

                {!isCollapsed && <span className="flex-1 truncate">{label}</span>}

                {badge > 0 && (
                  isCollapsed ? (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white shadow-[0_0_0_1px_rgba(239,68,68,0.3)] animate-pulse" />
                  ) : (
                    <span className="flex-shrink-0 min-w-[20px] h-[20px] px-1.5 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center leading-none shadow-[0_2px_6px_rgba(239,68,68,0.45)] ring-2 ring-white animate-pulse">
                      {badge > 99 ? '99+' : badge}
                    </span>
                  )
                )}
                {external && !isCollapsed && (
                  <ExternalLink className="flex-shrink-0 w-3 h-3 text-gray-300 group-hover:text-[#5A3D7A]" strokeWidth={2.5} />
                )}
              </LinkEl>,
            );
          }
          return out;
        })()}
      </nav>

      {/* ── Bottom: profile + logout ─────────────────────────── */}
      <div className={`${role === 'corporate' ? 'px-3 py-3 border-t border-[#E8D5F0] space-y-1.5' : `${isCollapsed ? 'px-2' : 'px-3'} py-3 border-t border-gray-100 space-y-0.5`}`}>
        <Link
          href="/dashboard/profile"
          onClick={onNavigate}
          title={isCollapsed ? 'My Profile' : undefined}
          className={`group w-full flex items-center transition-all ${
            role === 'corporate'
              ? `gap-4 px-3 py-2.5 rounded-2xl text-[15px] font-semibold ${
                  pathname === '/dashboard/profile'
                    ? 'bg-white text-[#3D1F6B] shadow-[0_6px_18px_-6px_rgba(90,61,122,0.25)] ring-1 ring-[#E8D5F0]'
                    : 'text-[#5A3D7A]/80 hover:bg-white/55 hover:text-[#3D1F6B]'
                }`
              /* Match the nav rows above — Fredoka for quest-item feel. */
              : `${isCollapsed ? 'justify-center px-0 py-2' : 'gap-3 px-3 py-2.5'} rounded-xl font-fun text-[14px] tracking-tight ${
                  pathname === '/dashboard/profile'
                    ? 'bg-[#F0E5FF] text-[#3D1F6B] font-bold'
                    : 'text-[#6b5f7a] font-semibold hover:bg-[#f8f4fe] hover:text-[#5A3D7A]'
                }`
          }`}
        >
          <span className={`${role === 'corporate' ? 'w-14 h-14 rounded-2xl' : 'w-8 h-8 rounded-lg'} overflow-hidden flex-shrink-0 transition-all ${
            pathname === '/dashboard/profile'
              ? role === 'corporate' ? 'shadow-sm' : 'ring-2 ring-[#5A3D7A] scale-105 shadow-sm'
              : 'group-hover:scale-105'
          }`}>
            <Image src="/sidebar-icons/mi-perfil.png" alt="" width={role === 'corporate' ? 56 : 32} height={role === 'corporate' ? 56 : 32} className="w-full h-full object-cover" />
          </span>
          {!isCollapsed && (role === 'corporate' ? 'Mi perfil' : 'My Profile')}
        </Link>
        <button
          onClick={handleLogout}
          title={isCollapsed ? 'Sign Out' : undefined}
          className={`group w-full flex items-center transition-all ${
            role === 'corporate'
              ? 'gap-3 px-4 py-3 rounded-2xl text-[15px] font-semibold bg-[#F43F5E] text-white shadow-[0_10px_24px_-10px_rgba(244,63,94,0.6)] hover:bg-[#E11D48]'
              /* Sign Out matches the other nav rows typographically. */
              : `${isCollapsed ? 'justify-center px-0 py-2' : 'gap-3 px-3 py-2.5'} rounded-xl font-fun text-[14px] font-semibold tracking-tight text-[#9b8fa8] hover:bg-red-50 hover:text-red-500`
          }`}
        >
          <span className={`${role === 'corporate' ? 'w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-lg' : 'w-8 h-8 rounded-lg overflow-hidden group-hover:scale-105 group-hover:ring-1 group-hover:ring-red-300'} flex-shrink-0 transition-all`}>
            {role === 'corporate' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            ) : (
              <Image src="/sidebar-icons/cerrar-sesion.png" alt="" width={32} height={32} className="w-full h-full object-cover" />
            )}
          </span>
          {!isCollapsed && <span className="flex-1 text-left">{role === 'corporate' ? 'Cerrar Sesión' : 'Sign Out'}</span>}
          {role === 'corporate' && !isCollapsed && <span className="text-white/80 text-base leading-none">×</span>}
        </button>
      </div>
    </aside>
  );
}
