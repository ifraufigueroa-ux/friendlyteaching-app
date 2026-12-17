// FriendlyTeaching.cl — End screen for Friendlyrics® AND Friendlyflix®
// Same visual shell, brand-swapped copy + artwork. SlideRenderer routes
// both slide.type values here with the matching `brand` prop.
'use client';
import Image from 'next/image';
import type { Slide } from '@/types/firebase';

type Brand = 'Friendlyrics' | 'Friendlyflix';

interface Props {
  slide: Slide;
  brand?: Brand;
}

export default function FriendlyricsEndSlide({ slide, brand = 'Friendlyrics' }: Props) {
  const isFlix = brand === 'Friendlyflix';
  const song = slide.songData;
  const clip = slide.clipData;

  const artwork      = isFlix ? clip?.posterUrl : song?.albumArt;
  const titleLine    = isFlix ? clip?.title     : song?.title;
  const subtitleLine = isFlix ? clip?.source    : (song ? `by ${song.artist}` : undefined);
  const fallbackEmoji = isFlix ? '🎬' : '🎵';
  const poweredEmoji  = isFlix ? '🎬' : '🎵';

  // Friendlyflix keeps its existing dark-pink wrapper; Friendlyrics uses
  // the plum/saffron theme scope so it reads as one system with the rest
  // of the music-lesson player.
  const wrapperClass = isFlix
    ? 'flex flex-col items-center justify-center min-h-[420px] bg-gradient-to-br from-[#0F0A1C] via-[#2A1246] to-[#4B2D6E] p-8 rounded-2xl text-white text-center'
    : 'theme-friendlyrics flex flex-col items-center justify-center min-h-[420px] p-8 rounded-2xl text-center';

  return (
    <div className={wrapperClass}>
      <div className="mb-6">
        {artwork ? (
          <Image
            src={artwork}
            alt={titleLine ?? brand}
            width={96}
            height={96}
            className="w-24 h-24 rounded-2xl shadow-xl mx-auto mb-4 ring-2 ring-white/20"
          />
        ) : (
          <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center text-4xl mx-auto mb-4 ring-2 ring-white/20">
            {fallbackEmoji}
          </div>
        )}
      </div>

      <div className="space-y-2 mb-10">
        <p className="text-5xl">🎉</p>
        <h1 className={isFlix ? 'text-3xl font-extrabold drop-shadow-lg text-white' : 'fr-title-cream text-3xl md:text-4xl font-bold drop-shadow-lg'}>
          {slide.title ?? '¡Lección completada!'}
        </h1>
        {titleLine && <p className={isFlix ? 'text-white/70 text-base' : 'text-[var(--fr-violet)] text-base italic fr-display'}>{titleLine}</p>}
        {subtitleLine && <p className={isFlix ? 'text-white/50 text-sm' : 'text-[var(--fr-text-muted)] text-sm'}>{subtitleLine}</p>}
      </div>

      <div className="mt-auto">
        <div className={`inline-flex items-center gap-3 rounded-2xl px-6 py-3 backdrop-blur ${
          isFlix ? 'bg-white/10 border border-white/20' : 'fr-glass-card border border-white/15'
        }`}>
          <span className="text-2xl">{poweredEmoji}</span>
          <div className="text-left">
            <p className={`text-[10px] uppercase tracking-widest ${isFlix ? 'text-white/50' : 'text-[var(--fr-text-muted)]'}`}>Powered by</p>
            <p className={`font-extrabold text-lg tracking-tight ${isFlix ? 'text-white' : 'fr-title-saffron'}`}>
              {brand}<sup className="text-xs">®</sup>
            </p>
          </div>
        </div>
        <p className={`text-xs mt-4 ${isFlix ? 'text-white/30' : 'text-[var(--fr-text-muted)]/60'}`}>FriendlyTeaching.cl</p>
      </div>
    </div>
  );
}
