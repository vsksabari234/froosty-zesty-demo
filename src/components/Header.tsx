import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_LOGO } from '../data/frostyData';

interface HeaderProps {
  onOpenWhatsApp: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#experience', label: 'Experience' },
  { href: '#occasions', label: 'Events' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenWhatsApp }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const surfaceClasses = scrolled
    ? 'bg-[#FAF5EE] border-b border-[#2A1A14]/12 text-[#2A1A14]'
    : 'bg-gradient-to-b from-[#1E120D]/62 to-transparent text-[#FAF5EE] border-b border-transparent';

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${surfaceClasses}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Official circular FZ logo + single-line wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <img
              src={BRAND_LOGO}
              alt="Frosty Zesty official logo"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover bg-[#09090B] ring-1 ring-[#F4BE37]/45 shrink-0"
            />
            <span className="font-display text-lg md:text-2xl tracking-[-0.02em] font-medium">
              Frosty Zesty
            </span>
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium tracking-[0.01em]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 relative group opacity-92 hover:opacity-100 transition-opacity"
              >
                {link.label}
                <span
                  className={`block h-[1.5px] w-0 group-hover:w-full transition-all duration-200 ${
                    scrolled ? 'bg-[#C72D3D]' : 'bg-[#F4BE37]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className={`px-4 py-2 text-xs md:text-[13px] font-medium rounded-full inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                scrolled
                  ? 'bg-[#C72D3D] text-[#FAF5EE] hover:bg-[#A0202D]'
                  : 'bg-[#F4BE37] text-[#2A1A14] hover:bg-[#FAF5EE]'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`md:hidden p-2 rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center ${
                scrolled
                  ? 'text-[#2A1A14] hover:bg-[#2A1A14]/8'
                  : 'text-[#FAF5EE] hover:bg-white/15'
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1E120D]/68 md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#FAF5EE] text-[#2A1A14] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#2A1A14]/12">
                  <div className="inline-flex items-center gap-2.5">
                    <img
                      src={BRAND_LOGO}
                      alt="Frosty Zesty logo"
                      className="w-9 h-9 rounded-full object-cover bg-[#09090B]"
                    />
                    <span className="font-display text-xl">Frosty Zesty</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 rounded-full hover:bg-[#2A1A14]/8 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <ul className="mt-7 space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3.5 text-2xl font-display text-[#2A1A14] hover:text-[#C72D3D] transition-colors border-b border-[#2A1A14]/8"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#2A1A14]/12 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenWhatsApp();
                  }}
                  className="w-full py-3.5 px-5 rounded-full bg-[#C72D3D] text-[#FAF5EE] text-sm font-medium hover:bg-[#A0202D] transition-colors inline-flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Order / Enquire on WhatsApp</span>
                </button>
                <p className="font-hand text-xl text-[#2D7A5B] text-center tracking-wide">
                  SIP • SCOOP • SMILE!
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
