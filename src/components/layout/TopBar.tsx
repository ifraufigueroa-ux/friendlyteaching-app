// FriendlyTeaching.cl — TopBar
'use client';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface Props {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  /** Optional visual leading slot (e.g. a logo circle) rendered to the left
   *  of the title block. Kept optional so existing pages render unchanged. */
  leading?: React.ReactNode;
}

export default function TopBar({ title, subtitle, actions, breadcrumbs, leading }: Props) {
  const { profile } = useAuthStore();

  return (
    <header className="glass-strong border-b border-white/30 px-4 sm:px-6 py-3 sm:py-4 shadow-glass">
      {/* Row 1: title block + avatar. On mobile the avatar sits inline
          top-right; actions drop to their own row below. On md+ everything
          fits on a single row with actions between title and avatar. */}
      <div className="flex items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {leading && <div className="flex-shrink-0">{leading}</div>}
          <div className="min-w-0 flex-1">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-1 flex-wrap">
                {breadcrumbs.map((crumb, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    {i > 0 && <span className="text-gray-300">›</span>}
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-[#9B7CB8] transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-[#9B7CB8] font-medium">{crumb.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}
            {/* Title in Fraunces (serif, SOFT axis) to match the brand
                mark in the Sidebar and the welcome hero. The previous
                Inter extra-bold read as generic SaaS copy on the
                dashboards; Fraunces gives each section a voice. */}
            <h1
              className="font-serif text-xl sm:text-2xl font-semibold text-gradient-purple truncate tracking-tight leading-tight"
              style={{ fontVariationSettings: '"SOFT" 50' }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                className="font-serif italic text-xs sm:text-sm text-gray-500 mt-0.5 truncate"
                style={{ fontVariationSettings: '"SOFT" 70' }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Right cluster — desktop keeps actions + avatar together */}
        <div className="hidden md:flex items-center gap-4 flex-shrink-0">
          {actions}
          <div className="flex items-center gap-2 pl-4 border-l border-gray-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C8A8DC] to-[#9B7CB8] flex items-center justify-center text-sm font-bold text-white shadow-purple-sm">
              {profile?.fullName?.[0]?.toUpperCase() ?? '?'}
            </div>
            <span className="text-sm font-medium text-gray-700">
              {profile?.fullName?.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Mobile: only the avatar stays on row 1 so the title has room */}
        <div className="md:hidden flex items-center flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C8A8DC] to-[#9B7CB8] flex items-center justify-center text-sm font-bold text-white shadow-purple-sm">
            {profile?.fullName?.[0]?.toUpperCase() ?? '?'}
          </div>
        </div>
      </div>

      {/* Row 2 (mobile only): actions — horizontally scrollable when they overflow */}
      {actions && (
        <div className="md:hidden mt-3 -mx-1 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {actions}
        </div>
      )}
    </header>
  );
}
