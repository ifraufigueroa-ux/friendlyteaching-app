// FriendlyTeaching.cl — Slide 1: Song Cover
'use client';
import Image from 'next/image';
import type { Slide } from '@/types/firebase';

interface Props { slide: Slide; }

function extractVideoId(url: string): string | null {
  const m = url.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m?.[1] ?? null;
}

export default function SongCoverSlide({ slide }: Props) {
  const song   = slide.songData;
  const videoId = song?.youtubeUrl ? extractVideoId(song.youtubeUrl) : null;
  const imgSrc  = videoId
    ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
    : song?.albumArt ?? null;

  return (
    <div className="theme-friendlyrics relative flex flex-col h-full min-h-[480px] overflow-hidden">

      {/* Album art — full blurred background */}
      {imgSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imgSrc}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-25 blur-2xl scale-110 pointer-events-none select-none"
        />
      )}

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center flex-1 px-8 py-10 gap-6">

        {/* Album art — prominent card */}
        {imgSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgSrc}
            alt={song?.title ?? 'cover'}
            className="w-56 h-56 rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-2 ring-white/15 object-cover"
          />
        ) : (
          <div className="w-56 h-56 rounded-3xl bg-white/10 flex items-center justify-center text-7xl shadow-2xl ring-2 ring-white/15">
            🎵
          </div>
        )}

        {/* Friendlyrics® badge with logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/logo-friendlyteaching.jpg"
            alt="FriendlyTeaching"
            width={26}
            height={26}
            className="rounded-full opacity-80"
          />
          <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--fr-violet)]">
            Friendlyrics<sup className="text-[9px]">®</sup>
          </span>
        </div>

        {/* Title + artist */}
        <div className="text-center max-w-2xl">
          <h1 className="fr-title-cream text-4xl md:text-5xl font-bold leading-tight drop-shadow-lg mb-3">
            {song?.title ?? slide.title ?? 'Music Lesson'}
          </h1>
          <p className="text-xl text-[var(--fr-violet)] font-medium italic">
            {song?.artist ? `by ${song.artist}` : slide.subtitle ?? ''}
          </p>
        </div>

        {/* Tagline */}
        <p className="text-[var(--fr-text-muted)] text-sm italic">
          Let&apos;s learn English through music.
        </p>
      </div>
    </div>
  );
}
