import { useState, useEffect } from 'react';
import { Menu, X, Phone, Facebook, Wrench, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenQuote: () => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why WM', href: '#why-choose-us' },
    { name: 'Our Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner (Contact Details and Badges) */}
      <div className="bg-slate-50 text-slate-700 text-xs py-2 px-4 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-slate-500">
            <span className="flex items-center gap-1">
              <Phone size={13} className="text-[#D62828]" />
              <span>Call: <a href="tel:+16479896359" className="hover:text-[#D62828] transition-colors font-medium">+164 7-989 6359</a></span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Open: Mon - Fri: 8am - 5:30pm | Sat: 8am - 1pm</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/p/W-M-Auto-Service-100054381226023/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#D62828] flex items-center gap-1 transition-colors"
              aria-label="Facebook Page"
            >
              <Facebook size={14} />
              <span className="hidden leading-none xs:inline text-[11px]">Follow us on Facebook</span>
            </a>
            <div className="flex items-center gap-1 text-[#D62828] font-semibold text-[11px]">
              <Shield size={12} className="text-[#D62828]" />
              <span>Niagara Falls Certified Workshop</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        id="navbar"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100 py-3'
            : 'bg-white border-b border-slate-100 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-[#D62828] rounded flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300 shadow-md shadow-red-200">
                <span className="font-bold text-xl">WM</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-[#222222]">
                AUTO <span className="text-[#D62828]">SERVICE</span>
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#D62828] transition-all duration-200 relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D62828] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* CTA Button, Phone Display and Mobile Menu Handler */}
            <div className="flex items-center gap-5">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] text-slate-400 font-bold tracking-widest leading-none">CALL NOW</p>
                <p className="text-[#D62828] text-lg font-extrabold leading-tight">+164 7-989 6359</p>
              </div>

              <button
                onClick={onOpenQuote}
                id="btn-nav-quote"
                className="hidden sm:inline-flex bg-[#D62828] text-white px-6 py-2.5 rounded-full hover:bg-red-800 transition-colors shadow-lg shadow-red-200 text-sm font-bold tracking-wide cursor-pointer"
              >
                Book Service
              </button>

              <button
                onClick={() => window.open('tel:+16479896359')}
                className="sm:hidden bg-slate-50 text-[#D62828] p-2.5 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                aria-label="Call Now"
              >
                <Phone size={18} className="text-[#D62828]" />
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors outline-hidden border border-slate-200"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden bg-white border-t border-slate-100 shadow-xl"
            >
              <div className="px-4 pt-3 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-lg text-base font-bold text-slate-700 hover:text-[#D62828] hover:bg-slate-50 transition-all"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-slate-100 px-4 space-y-3">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenQuote();
                    }}
                    className="w-full bg-[#D62828] hover:bg-red-800 text-white py-3.5 rounded-full text-sm font-bold tracking-wide transition-colors cursor-pointer text-center block shadow-md shadow-red-200"
                  >
                    Book Service
                  </button>
                  <a
                    href="tel:+16479896359"
                    className="w-full bg-slate-50 text-slate-800 py-3.5 rounded-full text-sm font-bold tracking-wide transition-colors text-center block border border-slate-200"
                  >
                    Call Now: +164 7-989 6359
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
