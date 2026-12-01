'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0E5FF] via-white to-[#E8F5E9] flex flex-col items-center justify-center p-6">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-10">
        <Image src="/logo-friendlyteaching.jpg" alt="FriendlyTeaching" width={36} height={36} className="rounded-xl object-cover" />
        <span className="font-extrabold text-[#5A3D7A] text-xl tracking-tight">FriendlyTeaching.cl</span>
      </Link>

      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-extrabold text-[#5A3D7A] text-center mb-2">Portal de Clases</h1>
        <p className="text-gray-500 text-center mb-10">¿Cómo quieres ingresar hoy?</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Profesor */}
          <Link
            href="/auth/login"
            className="group flex flex-col items-center gap-4 bg-white rounded-3xl p-8 shadow-md border-2 border-transparent hover:border-[#C8A8DC] hover:shadow-xl transition-all duration-200"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#F0E5FF] flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-200">
              👩‍🏫
            </div>
            <div className="text-center">
              <p className="font-extrabold text-[#5A3D7A] text-lg">Profesor</p>
              <p className="text-xs text-gray-400 mt-1">Accede a tu panel de clases</p>
            </div>
          </Link>

          {/* Estudiante */}
          <Link
            href="/auth/login"
            className="group flex flex-col items-center gap-4 bg-white rounded-3xl p-8 shadow-md border-2 border-transparent hover:border-[#A8E6A1] hover:shadow-xl transition-all duration-200"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#E8F5E9] flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-200">
              🎓
            </div>
            <div className="text-center">
              <p className="font-extrabold text-[#2D6E2A] text-lg">Estudiante</p>
              <p className="text-xs text-gray-400 mt-1">Accede a tu plataforma</p>
            </div>
          </Link>
        </div>
      </div>

      <p className="mt-12 text-xs text-gray-300">© {new Date().getFullYear()} FriendlyTeaching.cl</p>
    </div>
  );
}
