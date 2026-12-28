// FriendlyTeaching.cl — History Modal (slide-over drawer)
'use client';
import { useMemo, useState, useEffect } from 'react';
import { doc, deleteDoc } from 'firebase/firestore';
import {
  ClipboardList,
  X,
  CheckCircle2,
  XCircle,
  Inbox,
  RotateCw,
  FileText,
  Trash2,
  BookOpen,
  MessageSquare,
  Target,
  Sparkles,
  Smile,
  Frown,
  Search,
  type LucideIcon,
} from 'lucide-react';
import { db } from '@/lib/firebase/config';
import { useClassHistory } from '@/hooks/useClassHistory';
import type { ClassHistoryEntry } from '@/hooks/useClassHistory';
import { highlightPieces, matchesKeywords, toKeywords } from '@/lib/text/keywordSearch';

const DAY_ES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MOOD_ICON: Record<string, LucideIcon> = { great: Sparkles, good: Smile, regular: Frown };
const MOOD_LABEL: Record<string, string> = { great: 'Great', good: 'Good', regular: 'So-so' };

type Range = '7' | '30' | '90' | 'all';
type AttendFilter = 'all' | 'attended' | 'absent';

function resolveDate(entry: ClassHistoryEntry): Date {
  const d = entry.date as unknown as { toDate?: () => Date; seconds?: number };
  if (typeof d.toDate === 'function') return d.toDate();
  if (d.seconds) return new Date(d.seconds * 1000);
  return new Date(entry.date as unknown as string);
}

interface Props {
  teacherId: string;
  onClose: () => void;
}

export default function HistoryModal({ teacherId, onClose }: Props) {
  const { history, loading } = useClassHistory(teacherId, 3650);

  const [range, setRange]               = useState<Range>('30');
  const [attendFilter, setAttendFilter] = useState<AttendFilter>('all');
  const [studentFilter, setStudentFilter] = useState('');
  const [studentDropdownOpen, setStudentDropdownOpen] = useState(false);
  const [searchDraft, setSearchDraft]   = useState('');
  const [search, setSearch]             = useState('');
  const [expandedId, setExpandedId]     = useState<string | null>(null);
  const [deletingId, setDeletingId]     = useState<string | null>(null);
  const [visible, setVisible]           = useState(false);

  async function handleDelete(entryId: string) {
    setDeletingId(entryId);
    try {
      await deleteDoc(doc(db, 'classHistory', entryId));
    } catch (e) {
      console.error('[HistoryModal] delete failed:', e);
    } finally {
      setDeletingId(null);
    }
  }

  // Animate in on mount
  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  const keywords = useMemo(() => toKeywords(search), [search]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const next = searchDraft.trim();
    setSearch(next);
    setExpandedId(null);
    // A keyword is usually about an older class, so look beyond the last 30 days.
    if (next) setRange('all');
  }

  function clearSearch() {
    setSearchDraft('');
    setSearch('');
  }

  const studentNames = useMemo(() => {
    const names = new Set(history.map((e) => e.studentName));
    return [...names].sort();
  }, [history]);

  const filtered = useMemo(() => {
    const cutoff = new Date();
    if (range !== 'all') cutoff.setDate(cutoff.getDate() - parseInt(range));
    return history.filter((e) => {
      const d = resolveDate(e);
      if (range !== 'all' && d < cutoff) return false;
      if (attendFilter === 'attended' && !e.attended) return false;
      if (attendFilter === 'absent' && e.attended) return false;
      if (studentFilter && e.studentName !== studentFilter) return false;
      if (keywords.length > 0 && !matchesKeywords(
        [e.studentName, e.notes?.covered, e.notes?.performance, e.notes?.nextClass, e.notes?.homework],
        keywords,
      )) return false;
      return true;
    });
  }, [history, range, attendFilter, studentFilter, keywords]);

  const stats = useMemo(() => {
    const total = filtered.length;
    const attended = filtered.filter((e) => e.attended).length;
    return { total, attended, absent: total - attended };
  }, [filtered]);

  const grouped = useMemo(() => {
    const groups = new Map<string, ClassHistoryEntry[]>();
    for (const e of filtered) {
      const d = resolveDate(e);
      const mon = new Date(d);
      const dow = mon.getDay();
      mon.setDate(mon.getDate() - (dow === 0 ? 6 : dow - 1));
      mon.setHours(0, 0, 0, 0);
      const key = mon.toISOString().slice(0, 10);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(e);
    }
    return [...groups.entries()]
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([weekKey, entries]) => ({
        weekKey,
        weekLabel: formatWeekLabel(weekKey),
        entries: entries.sort((a, b) => resolveDate(b).getTime() - resolveDate(a).getTime()),
      }));
  }, [filtered]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full w-full max-w-2xl glass-strong z-50 flex flex-col shadow-glass-xl transition-transform duration-300 border-l border-white/30"
        style={{ transform: visible ? 'translateX(0)' : 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-800 inline-flex items-center gap-2"><ClipboardList className="w-4 h-4" strokeWidth={2.25} /> Class history</h2>
            <p className="text-xs text-gray-400 mt-0.5">{history.length} records in total</p>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Stats strip */}
        <div className="flex gap-4 px-6 py-3 bg-[#F8F4FF] border-b border-[#E8D5FF] flex-shrink-0">
          <div className="text-center">
            <p className="text-xl font-extrabold text-[#5A3D7A]">{stats.total}</p>
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Total</p>
          </div>
          <div className="w-px bg-[#E8D5FF]" />
          <div className="text-center">
            <p className="text-xl font-extrabold text-green-600">{stats.attended}</p>
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Attended</p>
          </div>
          <div className="w-px bg-[#E8D5FF]" />
          <div className="text-center">
            <p className="text-xl font-extrabold text-red-500">{stats.absent}</p>
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">No shows</p>
          </div>
          {stats.total > 0 && (
            <>
              <div className="w-px bg-[#E8D5FF]" />
              <div className="text-center">
                <p className="text-xl font-extrabold text-[#5A3D7A]">
                  {Math.round((stats.attended / stats.total) * 100)}%
                </p>
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Attendance</p>
              </div>
            </>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 px-6 py-3 border-b border-gray-100 flex-shrink-0">
          {/* Date range */}
          <div className="flex gap-1">
            {(['7', '30', '90', 'all'] as Range[]).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  range === r ? 'bg-[#5A3D7A] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {r === 'all' ? 'All' : `${r}d`}
              </button>
            ))}
          </div>

          {/* Attendance */}
          <div className="flex gap-1">
            {(['all', 'attended', 'absent'] as AttendFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setAttendFilter(f)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  attendFilter === f ? 'bg-[#5A3D7A] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {f === 'all'
                  ? 'All'
                  : f === 'attended'
                    ? <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3" strokeWidth={2.5} /> Attended</span>
                    : <span className="inline-flex items-center gap-1"><XCircle className="w-3 h-3" strokeWidth={2.5} /> No shows</span>}
              </button>
            ))}
          </div>

          {/* Student — custom dropdown to avoid native select overflowing off right edge */}
          <div className="relative">
            <button
              onClick={() => setStudentDropdownOpen(o => !o)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer flex items-center gap-1 max-w-[160px]"
            >
              <span className="truncate">{studentFilter || 'All students'}</span>
              <span className="flex-shrink-0 text-[9px] opacity-60">▾</span>
            </button>
            {studentDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 z-20 max-h-48 overflow-y-auto min-w-[180px]">
                <button
                  onClick={() => { setStudentFilter(''); setStudentDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-[11px] hover:bg-gray-50 transition-colors ${!studentFilter ? 'text-[#5A3D7A] font-semibold bg-[#F9F5FF]' : 'text-gray-600'}`}
                >
                  All students
                </button>
                {studentNames.map((n) => (
                  <button
                    key={n}
                    onClick={() => { setStudentFilter(n); setStudentDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-[11px] hover:bg-gray-50 transition-colors ${studentFilter === n ? 'text-[#5A3D7A] font-semibold bg-[#F9F5FF]' : 'text-gray-700'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Keyword search — combines with the filters above */}
        <form onSubmit={handleSearch} role="search" className="px-6 py-3 border-b border-gray-100 flex-shrink-0">
          <div className="flex gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2.25} />
              <input
                type="text"
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
                aria-label="Search class notes"
                placeholder={studentFilter ? `Search ${studentFilter}'s classes…` : 'Search topics, notes, homework…'}
                className="w-full pl-9 pr-9 py-2 rounded-xl border border-gray-200 bg-white text-base sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#9B7CB8]"
              />
              {(searchDraft || search) && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#5A3D7A] text-white hover:bg-[#4A3265] transition-colors flex-shrink-0"
            >
              Search
            </button>
          </div>
          {search && !loading && (
            <p role="status" className="text-xs text-gray-500 mt-2">
              {filtered.length} {filtered.length === 1 ? 'class matches' : 'classes match'} “{search}”
              {studentFilter && ` for ${studentFilter}`}
            </p>
          )}
        </form>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading ? (
            <div className="text-center py-12 text-gray-400 text-sm">Loading history…</div>
          ) : grouped.length === 0 ? (
            <div className="text-center py-12">
              <Inbox className="w-8 h-8 mx-auto mb-2 text-gray-300" strokeWidth={2} />
              <p className="text-gray-500 text-sm">{search ? `No classes match “${search}” with these filters.` : 'No records for this filter.'}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {grouped.map(({ weekKey, weekLabel, entries }) => (
                <div key={weekKey}>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    {weekLabel}
                  </p>
                  <div className="bg-gray-50 rounded-2xl divide-y divide-gray-100 border border-gray-100">
                    {entries.map((entry) => {
                      const d = resolveDate(entry);
                      const isExpanded = expandedId === entry.id;
                      const showDetails = isExpanded || keywords.length > 0;
                      const hasNotes = entry.notes && (
                        entry.notes.covered || entry.notes.performance ||
                        entry.notes.nextClass || entry.notes.homework || entry.notes.mood
                      );

                      return (
                        <div key={entry.id} className="relative group">
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white rounded-2xl transition-colors text-left pr-10"
                          >
                            <span className="flex-shrink-0">{entry.attended ? <CheckCircle2 className="w-4 h-4 text-green-500" strokeWidth={2.5} /> : <XCircle className="w-4 h-4 text-red-500" strokeWidth={2.5} />}</span>

                            <div className="w-20 flex-shrink-0">
                              <p className="text-xs font-bold text-gray-700">
                                {DAY_ES[d.getDay()]} {d.getDate()}/{d.getMonth() + 1}
                              </p>
                              <p className="text-[10px] text-gray-400">{entry.hour}:00</p>
                            </div>

                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-800 truncate"><Highlight text={entry.studentName} keywords={keywords} /></p>
                              <p className="text-[10px] text-gray-400 inline-flex items-center gap-1">
                                {entry.isRecurring ? <><RotateCw className="w-2.5 h-2.5" strokeWidth={2.5} /> Recurring</> : '• One-off'}
                                {entry.notes?.mood && (() => {
                                  const Mood = MOOD_ICON[entry.notes.mood];
                                  return Mood ? <> · <Mood className="w-2.5 h-2.5" strokeWidth={2.5} /></> : null;
                                })()}
                              </p>
                            </div>

                            <span className={`hidden sm:inline text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                              entry.attended ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                            }`}>
                              {entry.attended ? 'Attended' : 'No show'}
                            </span>

                            <div className="flex items-center gap-1 flex-shrink-0">
                              {hasNotes && (
                                <span className="text-[#9B7CB8] font-semibold bg-[#F0E5FF] px-1.5 py-0.5 rounded-full inline-flex items-center">
                                  <FileText className="w-2.5 h-2.5" strokeWidth={2.5} />
                                </span>
                              )}
                              <span className={`text-gray-400 text-sm transition-transform inline-block ${showDetails ? 'rotate-180' : ''}`}>
                                ▾
                              </span>
                            </div>
                          </button>

                          {/* Delete button — outside the expand button */}
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(entry.id); }}
                            disabled={deletingId === entry.id}
                            title="Delete this record"
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full text-gray-300 hover:bg-red-50 hover:text-red-400 transition-colors disabled:opacity-40 opacity-0 group-hover:opacity-100"
                          >
                            {deletingId === entry.id ? '…' : <Trash2 className="w-3 h-3" strokeWidth={2.5} />}
                          </button>

                          {showDetails && (
                            <div className="px-12 pb-3 pt-1">
                              {hasNotes ? (
                                <div className="grid grid-cols-1 gap-2">
                                  {entry.notes?.covered && (
                                    <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700 inline-flex items-center gap-1"><BookOpen className="w-3 h-3" strokeWidth={2.5} /> Topics:</span> <Highlight text={entry.notes.covered} keywords={keywords} /></p>
                                  )}
                                  {entry.notes?.performance && (
                                    <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700 inline-flex items-center gap-1"><MessageSquare className="w-3 h-3" strokeWidth={2.5} /> Performance:</span> <Highlight text={entry.notes.performance} keywords={keywords} /></p>
                                  )}
                                  {entry.notes?.nextClass && (
                                    <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700 inline-flex items-center gap-1"><Target className="w-3 h-3" strokeWidth={2.5} /> Next class:</span> <Highlight text={entry.notes.nextClass} keywords={keywords} /></p>
                                  )}
                                  {entry.notes?.homework && (
                                    <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700 inline-flex items-center gap-1"><ClipboardList className="w-3 h-3" strokeWidth={2.5} /> Homework:</span> <Highlight text={entry.notes.homework} keywords={keywords} /></p>
                                  )}
                                  {entry.notes?.mood && (() => {
                                    const Mood = MOOD_ICON[entry.notes.mood];
                                    return (
                                      <p className="text-xs text-gray-600">
                                        <span className="font-semibold text-gray-700 inline-flex items-center gap-1">{Mood && <Mood className="w-3 h-3" strokeWidth={2.5} />} Vibe:</span> {MOOD_LABEL[entry.notes.mood]}
                                      </p>
                                    );
                                  })()}
                                </div>
                              ) : (
                                <p className="text-xs text-gray-400 italic">No notes for this class.</p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Highlight({ text, keywords }: { text: string; keywords: string[] }) {
  if (keywords.length === 0) return <>{text}</>;
  return (
    <>
      {highlightPieces(text, keywords).map((p, i) =>
        p.hit ? <mark key={i} className="bg-amber-200 text-inherit rounded-sm">{p.text}</mark> : p.text,
      )}
    </>
  );
}

function formatWeekLabel(isoMonday: string): string {
  const d = new Date(isoMonday + 'T12:00:00');
  const now = new Date();
  const mon = new Date(now);
  const dow = now.getDay();
  mon.setDate(now.getDate() - (dow === 0 ? 6 : dow - 1));
  mon.setHours(0, 0, 0, 0);
  const diffWeeks = Math.round((mon.getTime() - d.getTime()) / (7 * 24 * 3600 * 1000));
  if (diffWeeks === 0) return 'This week';
  if (diffWeeks === 1) return 'Last week';
  const year = d.getFullYear() === now.getFullYear() ? '' : `, ${d.getFullYear()}`;
  return `Week of ${d.toLocaleDateString('en-US', { month: 'long' })} ${d.getDate()}${year}`;
}
