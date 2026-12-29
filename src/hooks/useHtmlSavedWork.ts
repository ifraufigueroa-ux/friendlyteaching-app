// FriendlyTeaching.cl — Saved work for interactive HTML lessons
//
// Some HTML lessons (the Essay Builder) are small apps: they redraw their own
// fields, so the generic input scan in HtmlContentSlide cannot see them. A
// lesson opts out of that scan with <meta name="ft-saved-work"> and talks to
// the classroom through postMessage instead:
//
//   lesson → host   ready | save {id, item} | remove {id} | complete
//   host → lesson   load {mode, userKey, items} | load-error | saved {id, updatedAt} | save-error {id}
//
// Items live in `htmlLessonResponses/{lessonId}_{studentId}.savedWork.{id}`,
// so one student can keep many pieces per lesson and the existing security
// rules (own document only) already cover them.
'use client';

import { useEffect, useRef, type RefObject } from 'react';
import {
  deleteField, doc, getDoc, serverTimestamp, setDoc, updateDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { readImpersonationClaims } from '@/lib/firebase/impersonate';
import type { HtmlSavedWork } from '@/types/firebase';

const PREFIX = 'ft-work:';
const FLUSH_DELAY_MS = 700;
const RETRY_DELAY_MS = 5000;
const MAX_ITEM_CHARS = 60_000;

export function managesSavedWork(html: string): boolean {
  return /<meta\s+name=["']ft-saved-work["']/i.test(html);
}

/** Slide lessons use the whole screen and have their own Next button, so the
 *  classroom must not float its buttons over them. */
export function isHtmlDeck(html: string | undefined): boolean {
  return !!html && /<meta\s+name=["']ft-layout["']\s+content=["']deck["']/i.test(html);
}

export interface SavedWorkStore {
  load(): Promise<{ items: Record<string, HtmlSavedWork>; readOnly: boolean }>;
  put(id: string, item: HtmlSavedWork): Promise<void>;
  remove(id: string): Promise<void>;
}

export function firestoreSavedWork(studentId: string, lessonId: string, teacherId?: string): SavedWorkStore {
  const ref = doc(db, 'htmlLessonResponses', `${lessonId}_${studentId}`);
  let isNew = false;
  return {
    async load() {
      const [snap, claims] = await Promise.all([getDoc(ref), readImpersonationClaims()]);
      isNew = !snap.exists();
      return {
        items: (snap.data()?.savedWork ?? {}) as Record<string, HtmlSavedWork>,
        readOnly: !!claims?.impersonatedBy,
      };
    },
    async put(id, item) {
      await setDoc(ref, {
        lessonId,
        studentId,
        ...(teacherId ? { teacherId } : {}),
        ...(isNew ? { startedAt: serverTimestamp() } : {}),
        updatedAt: serverTimestamp(),
        savedWork: { [id]: item },
      }, { merge: true });
      isNew = false;
    },
    async remove(id) {
      if (isNew) return;
      await updateDoc(ref, { [`savedWork.${id}`]: deleteField(), updatedAt: serverTimestamp() });
    },
  };
}

function isId(v: unknown): v is string {
  return typeof v === 'string' && /^[a-z0-9]{1,40}$/i.test(v);
}

function parseItem(v: unknown): HtmlSavedWork | null {
  if (!v || typeof v !== 'object') return null;
  const o = v as Record<string, unknown>;
  if (typeof o.title !== 'string' || typeof o.subtitle !== 'string' || typeof o.body !== 'string') return null;
  if (typeof o.createdAt !== 'number' || typeof o.updatedAt !== 'number') return null;
  if (!o.state || typeof o.state !== 'object') return null;
  if (JSON.stringify(o).length > MAX_ITEM_CHARS) return null;
  return {
    title: o.title, subtitle: o.subtitle, body: o.body,
    createdAt: o.createdAt, updatedAt: o.updatedAt,
    state: o.state as Record<string, unknown>,
  };
}

/** `store`: null = teacher preview (nothing persists); undefined = still
 *  resolving who the viewer is. Must be memoised by the caller. */
export function useHtmlSavedWork(opts: {
  enabled: boolean;
  iframeRef: RefObject<HTMLIFrameElement | null>;
  store: SavedWorkStore | null | undefined;
  userKey: string;
  /** The student pressed "Mark as complete" inside the lesson. */
  onComplete?: () => void;
}) {
  const { enabled, iframeRef, store, userKey } = opts;
  const onComplete = useRef(opts.onComplete);
  useEffect(() => { onComplete.current = opts.onComplete; });

  useEffect(() => {
    if (!enabled || store === undefined) return;
    let alive = true;
    let readOnly = store === null;
    let timer: number | null = null;
    const queue = new Map<string, HtmlSavedWork>();
    const inFlight = new Set<Promise<boolean>>();

    const send = (type: string, data: Record<string, unknown> = {}) => {
      iframeRef.current?.contentWindow?.postMessage({ type: PREFIX + type, ...data }, window.location.origin);
    };

    const schedule = (ms: number) => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(flush, ms);
    };

    function flush() {
      if (timer !== null) { window.clearTimeout(timer); timer = null; }
      if (!store) return;
      const batch = [...queue];
      queue.clear();
      for (const [id, item] of batch) {
        const write = store.put(id, item).then(
          () => { send('saved', { id, updatedAt: item.updatedAt }); return true; },
          (err) => {
            console.warn('[useHtmlSavedWork] save failed:', err);
            send('save-error', { id });
            // Keep the newest version and try again, unless the page is gone.
            if (!queue.has(id)) queue.set(id, item);
            if (alive) schedule(RETRY_DELAY_MS);
            return false;
          },
        );
        inFlight.add(write);
        write.finally(() => inFlight.delete(write));
      }
    }

    async function load() {
      if (!store) { send('load', { mode: 'preview', userKey: '', items: {} }); return; }
      try {
        const res = await store.load();
        if (!alive) return;
        readOnly = res.readOnly;
        send('load', { mode: readOnly ? 'preview' : 'account', userKey, items: res.items });
      } catch (err) {
        console.warn('[useHtmlSavedWork] load failed:', err);
        if (alive) send('load-error');
      }
    }

    function onMessage(ev: MessageEvent) {
      if (!iframeRef.current || ev.source !== iframeRef.current.contentWindow) return;
      const msg = ev.data as { type?: unknown; id?: unknown; item?: unknown } | null;
      if (msg?.type === `${PREFIX}ready`) { load(); return; }
      if (msg?.type === `${PREFIX}complete`) {
        // Leaving the page must not outrun the last save.
        if (readOnly) return;
        flush();
        Promise.all([...inFlight]).then((r) => { if (alive && r.every(Boolean)) onComplete.current?.(); });
        return;
      }
      if (readOnly || !store || !isId(msg?.id)) return;
      const id = msg.id;
      if (msg.type === `${PREFIX}save`) {
        const item = parseItem(msg.item);
        if (!item) { send('save-error', { id }); return; }
        queue.set(id, item);
        schedule(FLUSH_DELAY_MS);
      } else if (msg.type === `${PREFIX}remove`) {
        queue.delete(id);
        store.remove(id).catch((err) => {
          console.warn('[useHtmlSavedWork] remove failed:', err);
          send('remove-error', { id });
        });
      }
    }

    // "Save Progress" in the classroom: report the real outcome.
    function onSaveNow(ev: Event) {
      const waitFor = (ev as CustomEvent<SaveNowDetail>).detail?.waitFor;
      flush();
      waitFor?.push(Promise.all([...inFlight]).then((r) => r.every(Boolean)));
    }

    window.addEventListener('message', onMessage);
    window.addEventListener('ft-html-save-now', onSaveNow);
    // The lesson may have announced itself before this effect ran.
    send('hello');

    return () => {
      flush();
      alive = false;
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      window.removeEventListener('ft-html-save-now', onSaveNow);
    };
  }, [enabled, iframeRef, store, userKey]);
}

/** Listeners push a promise resolving to whether their save succeeded. */
export interface SaveNowDetail { waitFor: Promise<boolean>[] }
