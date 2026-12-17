// FriendlyTeaching.cl — Student Music Lesson Player
'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc, type DocumentSnapshot, type DocumentData } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuthStore } from '@/store/authStore';
import { Music, PartyPopper, Maximize2, Minimize2, ArrowLeft, ArrowRight } from 'lucide-react';
import SlideRenderer from '@/components/classroom/SlideRenderer';
import TopBar from '@/components/layout/TopBar';
import type { MusicLesson, Slide } from '@/types/firebase';

export default function MusicLessonPlayerPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const { firebaseUser, isInitialized } = useAuthStore();
  const [lesson, setLesson] = useState<MusicLesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [completed, setCompleted] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen().catch(() => { /* ignore */ });
    } else {
      document.exitFullscreen().catch(() => { /* ignore */ });
    }
  }

  useEffect(() => {
    if (isInitialized && !firebaseUser) router.replace('/auth/login');
    // Teachers can open lessons as preview — no redirect needed
  }, [isInitialized, firebaseUser, router]);

  useEffect(() => {
    if (!id) return;
    getDoc(doc(db, 'musicLessons', id)).then((snap: DocumentSnapshot<DocumentData>) => {
      if (snap.exists()) setLesson({ id: snap.id, ...snap.data() } as MusicLesson);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="theme-friendlyrics flex flex-col min-h-screen">
        <TopBar title="Friendlyrics®" />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[var(--fr-plum)] border-t-[var(--fr-saffron)] rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="theme-friendlyrics flex flex-col min-h-screen">
        <TopBar title="Friendlyrics®" />
        <div className="flex-1 flex items-center justify-center text-[var(--fr-text-muted)]">
          <div className="text-center">
            <div className="mb-2 flex justify-center"><Music className="w-10 h-10" strokeWidth={2} /></div>
            <p className="fr-display">Lesson not found.</p>
            <button onClick={() => router.back()} className="mt-3 text-sm text-[var(--fr-violet)] underline">Back</button>
          </div>
        </div>
      </div>
    );
  }

  const slides = lesson.slides;
  const slide: Slide = slides[currentSlide];
  const isLast = currentSlide === slides.length - 1;

  if (completed) {
    return (
      <div className="theme-friendlyrics flex flex-col min-h-screen">
        <TopBar title="Friendlyrics®" />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="fr-glass-card p-8 max-w-sm w-full text-center">
            {lesson.song.albumArt && (
              <Image src={lesson.song.albumArt} alt={lesson.song.title} width={96} height={96} className="w-24 h-24 rounded-2xl mx-auto mb-4 shadow-xl ring-1 ring-white/20" />
            )}
            <div className="mb-2 flex justify-center"><PartyPopper className="w-8 h-8 text-[var(--fr-saffron)]" strokeWidth={2} /></div>
            <h2 className="fr-title-cream text-2xl mb-1">Lesson complete!</h2>
            <p className="text-[var(--fr-text-muted)] text-sm mb-1">{lesson.song.title}</p>
            <p className="text-[var(--fr-text-muted)]/70 text-xs italic mb-6">by {lesson.song.artist}</p>
            <button
              onClick={() => router.push('/dashboard/student/music')}
              className="fr-cta w-full"
            >
              Back to Friendlyrics®
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={playerRef}
      className="theme-friendlyrics flex flex-col h-screen overflow-hidden"
    >
      {!isFullscreen && <TopBar title={`${lesson.song.title} – ${lesson.song.artist}`} />}

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-[rgba(200,168,220,0.14)] flex-shrink-0">
        <div
          className="h-full bg-gradient-to-r from-[var(--fr-plum)] to-[var(--fr-violet)] transition-all duration-500"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Slide counter */}
      <div className="flex items-center justify-between px-4 py-1 text-xs text-[var(--fr-text-muted)] flex-shrink-0">
        <span className="font-mono">{currentSlide + 1} / {slides.length}</span>
        <div className="flex items-center gap-2">
          <span className="capitalize">{slide.type?.replace(/_/g, ' ')}</span>
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            className="fr-pill-ghost text-[11px] inline-flex items-center gap-1"
          >
            {isFullscreen ? <><Minimize2 className="w-3 h-3" strokeWidth={2.5} /> Salir</> : <><Maximize2 className="w-3 h-3" strokeWidth={2.5} /> Full</>}
          </button>
        </div>
      </div>

      {/* Slide content */}
      <div className="flex-1 min-h-0 overflow-hidden px-6 pb-6">
        <div className="h-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/5">
        <SlideRenderer
          slide={slide}
          isTeacher={false}
          slideIndex={currentSlide}
          youtubeUrl={lesson.song.youtubeUrl}
          brand="Friendlyrics"
        />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-shrink-0 bg-[rgba(21,8,43,0.78)] backdrop-blur border-t border-white/10 px-4 py-2.5 flex gap-3 w-full">
        <button
          onClick={() => setCurrentSlide(v => Math.max(0, v - 1))}
          disabled={currentSlide === 0}
          className="fr-pill-ghost flex-1 inline-flex items-center justify-center gap-1.5 py-2"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.25} /> Back
        </button>
        <button
          onClick={() => {
            if (isLast) setCompleted(true);
            else setCurrentSlide(v => v + 1);
          }}
          className="fr-cta flex-1 inline-flex items-center justify-center gap-1.5"
        >
          {isLast ? <><PartyPopper className="w-4 h-4" strokeWidth={2.25} /> Finish</> : <>Next <ArrowRight className="w-4 h-4" strokeWidth={2.25} /></>}
        </button>
      </div>
    </div>
  );
}
