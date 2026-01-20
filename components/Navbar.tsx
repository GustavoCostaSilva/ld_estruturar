
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  scrolled: boolean;
}

const Logo: React.FC = () => (
  <svg 
    viewBox="0 0 100 115" 
    className="w-6 md:w-8 h-auto transition-transform duration-500 group-hover:scale-110"
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="logo-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8d6e1d" />
        <stop offset="30%" stopColor="#d4af35" />
        <stop offset="50%" stopColor="#f3d87e" />
        <stop offset="70%" stopColor="#d4af35" />
        <stop offset="100%" stopColor="#8d6e1d" />
      </linearGradient>
    </defs>
    <path 
      d="M50 5L92 28.5V86.5L50 110L8 86.5V28.5L50 5Z" 
      stroke="url(#logo-gold-gradient)" 
      strokeWidth="2" 
      className="opacity-30"
    />
    <path 
      d="M82 32L50 14L18 32V82L50 100L82 82V70H45V60H75V50H45V40H82V32Z" 
      fill="url(#logo-gold-gradient)"
      className="drop-shadow-[0_0_10px_rgba(212,175,53,0.3)]"
    />
  </svg>
);

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const leftLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
  ];

  const rightLinks = [
    { name: 'Galeria', href: '#projetos' },
    { name: 'Contato', href: '#contato' },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <>
    <motion.nav 
      initial={{ y: -100, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed left-1/2 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled 
          ? 'top-4 w-[90%] md:w-auto' 
          : 'top-6 md:top-8 w-[95%] md:w-[90%] max-w-6xl'
      }`}
    >
      <div className={`relative flex items-center justify-between transition-all duration-500 overflow-hidden
        ${scrolled 
          ? 'bg-[#050505]/80 backdrop-blur-xl border border-white/10 rounded-full py-2 px-2 md:px-8 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] md:gap-12' 
          : 'bg-transparent border border-transparent rounded-none py-4 px-0 md:gap-24'
        }
      `}>
        
        {/* Background Gradient for Scrolled State (Shiny Glass Edge) */}
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
           <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-20"></div>
           <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        {/* Initial State Background (Subtle Strip) - Only visible when NOT scrolled */}
        {!scrolled && (
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-transparent backdrop-blur-[2px] rounded-full border border-white/5 md:hidden"></div>
        )}

        {/* --- LEFT LINKS (Desktop) --- */}
        <div className={`hidden md:flex items-center gap-2 relative z-10 transition-all duration-500 ${scrolled ? 'translate-x-0' : 'translate-x-0'}`}>
          {leftLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-5 py-2 group"
            >
              <span className={`relative z-10 text-[10px] font-bold uppercase tracking-[0.25em] transition-colors duration-300 ${scrolled ? 'text-gray-300 group-hover:text-white' : 'text-gray-300 group-hover:text-white'}`}>
                {link.name}
              </span>
              
              {/* Hover Highlight */}
              {hoveredLink === link.name && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* --- CENTER LOGO --- */}
        <motion.a 
           href="#"
           className={`relative z-10 flex items-center justify-center group flex-shrink-0 ${!scrolled && 'md:scale-125'} transition-transform duration-500`}
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.95 }}
        >
          {/* Logo Glow */}
          <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <Logo />
        </motion.a>

        {/* --- RIGHT LINKS (Desktop) --- */}
        <div className={`hidden md:flex items-center gap-2 relative z-10 transition-all duration-500`}>
          {rightLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-5 py-2 group"
            >
              <span className={`relative z-10 text-[10px] font-bold uppercase tracking-[0.25em] transition-colors duration-300 ${scrolled ? 'text-gray-300 group-hover:text-white' : 'text-gray-300 group-hover:text-white'}`}>
                {link.name}
              </span>
              
              {/* Hover Highlight */}
              {hoveredLink === link.name && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* --- MOBILE MENU BUTTON --- */}
        <div className="md:hidden relative z-10 pr-4 pl-4 border-l border-white/10 ml-auto h-8 flex items-center">
          <button 
            className="text-white hover:text-primary transition-colors flex items-center gap-2 group"
            onClick={() => setIsMenuOpen(true)}
          >
            <span className="text-[9px] uppercase tracking-widest font-bold hidden sm:block">Menu</span>
            <div className="flex flex-col gap-[5px] items-end group-hover:gap-[6px] transition-all">
                <span className="w-5 h-px bg-current transition-all"></span>
                <span className="w-3 h-px bg-current group-hover:w-5 transition-all"></span>
            </div>
          </button>
        </div>

      </div>
    </motion.nav>

    {/* --- FULLSCREEN MOBILE MENU OVERLAY --- */}
    <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-2xl md:hidden"
          >
            {/* Header do Menu */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
               <span className="text-primary text-xs font-bold uppercase tracking-[0.3em]">Navegação</span>
               <button 
                 onClick={() => setIsMenuOpen(false)}
                 className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
               >
                 <span className="material-symbols-outlined">close</span>
               </button>
            </div>

            {/* Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-8 p-6">
              {allLinks.map((link, idx) => (
                <motion.a 
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 + 0.2, duration: 0.5, type: "spring" }}
                  onClick={() => setIsMenuOpen(false)}
                  className="group relative"
                >
                  <span className="font-display text-4xl text-white/50 group-hover:text-white transition-colors duration-300 font-bold">
                    {link.name}
                  </span>
                  <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </motion.a>
              ))}
            </div>

            {/* Footer do Menu */}
            <div className="p-8 border-t border-white/10 text-center">
              <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-4">Siga-nos</p>
              <div className="flex justify-center gap-6">
                {['IG', 'IN', 'BE'].map((social) => (
                   <a key={social} href="#" className="text-white hover:text-primary transition-colors text-xs font-bold">{social}</a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
