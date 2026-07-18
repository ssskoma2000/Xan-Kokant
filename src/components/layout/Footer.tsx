"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gradient-to-b from-[#050505] to-[#000] border-t border-[rgba(255,255,255,0.03)] relative overflow-hidden">
      {/* Top gold line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-500)]/30 to-transparent" />

      {/* Decorative background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[var(--gold-500)]/2 rounded-full blur-[200px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20 pb-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl tracking-widest text-gradient-gold">
                XAN KOKAND
              </h2>
              <div className="w-12 h-[1px] bg-[var(--gold-500)]/50 mt-3" />
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
              Experience the pinnacle of Kokand national cuisine. A world-class culinary journey in the heart of Tashkent.
            </p>
            <div className="flex gap-3 mt-2">
              <a 
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass hover:bg-[var(--gold-500)]/10 flex items-center justify-center text-gray-400 hover:text-[var(--gold-500)] transition-all duration-300 group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a 
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass hover:bg-[var(--gold-500)]/10 flex items-center justify-center text-gray-400 hover:text-[var(--gold-500)] transition-all duration-300 group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
              <a 
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass hover:bg-[var(--gold-500)]/10 flex items-center justify-center text-gray-400 hover:text-[var(--gold-500)] transition-all duration-300 group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C7.802 0 4 3.403 4 7.602C4 11.8 7.469 16.812 12 24C16.531 16.812 20 11.8 20 7.602C20 3.403 16.199 0 12 0zm0 11a3 3 0 110-6 3 3 0 010 6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-base text-[var(--gold-500)] tracking-wider">
              HOURS
            </h3>
            <div className="space-y-3 text-sm font-light">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Monday - Sunday</span>
                <span className="text-white/80">11:00 - 23:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Weekend Events</span>
                <span className="text-white/80">11:00 - 00:00</span>
              </div>
              <div className="flex items-center gap-2 mt-3 text-[10px] uppercase tracking-wider text-[var(--gold-500)]/60">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Open Daily
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-base text-[var(--gold-500)] tracking-wider">
              LOCATION
            </h3>
            <div className="space-y-3 text-sm font-light">
              <p className="text-gray-400 leading-relaxed">
                Yahyo Gulyamov Street<br />
                Tashkent, Uzbekistan
              </p>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-[var(--gold-500)] hover:text-[var(--gold-400)] transition-colors group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-base text-[var(--gold-500)] tracking-wider">
              CONTACT
            </h3>
            <div className="space-y-3 text-sm font-light">
              <a href="tel:+998880030111" className="flex items-center gap-3 text-gray-400 hover:text-[var(--gold-400)] transition-colors group">
                <svg className="w-4 h-4 text-[var(--gold-500)]/70 group-hover:text-[var(--gold-400)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +998 88 003 01 11
              </a>
              <a href="mailto:reservations@xankokand.uz" className="flex items-center gap-3 text-gray-400 hover:text-[var(--gold-400)] transition-colors group">
                <svg className="w-4 h-4 text-[var(--gold-500)]/70 group-hover:text-[var(--gold-400)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                reservations@xankokand.uz
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] md:text-xs text-gray-600 font-light tracking-wider">
            &copy; {currentYear} Xan Kokand. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[10px] md:text-xs text-gray-600 font-light tracking-wider">
            <span>🇺🇿 Made in Uzbekistan</span>
            <span className="text-white/10">|</span>
            <span>Luxury Dining Experience</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
