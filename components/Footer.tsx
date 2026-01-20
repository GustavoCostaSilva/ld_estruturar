
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-black relative pt-20 md:pt-32 overflow-hidden">
      
      {/* Elementos de Fundo */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 1. Pré-Footer CTA (Call to Action) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16 md:mb-24 border-b border-white/5 pb-16 md:pb-24">
          <div className="max-w-2xl">
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase mb-6 block">Vamos Conversar</span>
            <h2 className="text-white font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-[0.9]">
              Tem um projeto <br/>
              <span className="text-gray-500 italic font-light">visionário</span> em mente?
            </h2>
          </div>
          
          <motion.a 
            href="#contato"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative h-16 md:h-20 px-8 md:px-10 flex items-center justify-center bg-white text-background-dark rounded-full overflow-hidden transition-all duration-500 hover:bg-primary w-full md:w-auto"
          >
             <span className="relative z-10 text-xs md:text-sm font-bold uppercase tracking-widest group-hover:text-white transition-colors duration-300">Iniciar Consultoria</span>
             <div className="absolute inset-0 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
             <span className="material-symbols-outlined ml-4 relative z-10 group-hover:text-white transition-colors duration-300">arrow_outward</span>
          </motion.a>
        </div>

        {/* 2. Grid de Informações (Editorial Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-32">
          
          {/* Coluna 1: Endereço (3 cols) */}
          <div className="md:col-span-3">
             <h4 className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-6">Headquarters</h4>
             <address className="not-italic text-gray-400 text-sm font-light leading-relaxed">
               Rodovia CE-123, Km 5<br/>
               Distrito Industrial<br/>
               Morada Nova, CE<br/>
               62940-000
             </address>
             <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="inline-block mt-4 text-primary text-xs font-bold uppercase tracking-wider hover:text-white transition-colors border-b border-primary/30 pb-1">
               Ver no Mapa
             </a>
          </div>

          {/* Coluna 2: Contato (3 cols) */}
          <div className="md:col-span-3">
             <h4 className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-6">Contato Direto</h4>
             <ul className="space-y-4">
               <li>
                 <a href="mailto:contato@estruturar.com.br" className="text-white text-lg md:text-lg font-display hover:text-primary transition-colors break-words">
                   contato@estruturar.com.br
                 </a>
               </li>
               <li>
                 <a href="tel:+5588999999999" className="text-gray-400 text-sm font-light hover:text-white transition-colors">
                   +55 (88) 9.9999-9999
                 </a>
               </li>
               <li className="pt-2">
                 <span className="text-gray-600 text-xs">Seg — Sex, 08h às 18h</span>
               </li>
             </ul>
          </div>

          {/* Coluna 3: Sitemaps (3 cols) */}
          <div className="md:col-span-3">
             <h4 className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-6">Menu</h4>
             <ul className="space-y-2">
               {['A Oficina', 'Especialidades', 'Acervo', 'Área do Cliente'].map((item) => (
                 <li key={item}>
                   <a href="#" className="text-gray-400 text-sm hover:text-white hover:translate-x-2 transition-all duration-300 inline-block">
                     {item}
                   </a>
                 </li>
               ))}
             </ul>
          </div>

          {/* Coluna 4: Social (3 cols) */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
             <div className="flex gap-4">
                {['Instagram', 'LinkedIn', 'Behance'].map((social) => (
                  <a key={social} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-500 group">
                    <span className="text-[10px] font-bold uppercase">{social.substring(0, 2)}</span>
                  </a>
                ))}
             </div>
             
             <button 
               onClick={scrollToTop}
               className="hidden md:flex flex-col items-center gap-2 group mt-8"
             >
               <div className="h-12 w-px bg-white/20 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full bg-primary -translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
               </div>
               <span className="text-[9px] text-white/40 uppercase tracking-widest group-hover:text-primary transition-colors">Topo</span>
             </button>
          </div>

        </div>

        {/* 3. Rodapé Inferior (Legal) */}
        <div className="border-t border-white/5 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest font-bold text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Estruturar Engenharia.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Termos de Uso</a>
            <span className="text-gray-800 hidden md:inline">|</span>
            <a href="#" className="hover:text-primary transition-colors">Design by Gemini</a>
          </div>
        </div>
      </div>

      {/* 4. Tipografia Monumental de Fundo */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[35%] w-full text-center pointer-events-none select-none z-0">
         <h1 className="text-[20vw] md:text-[22vw] leading-none font-display font-black text-white/[0.02] tracking-tighter whitespace-nowrap">
           ESTRUTURAR
         </h1>
      </div>

    </footer>
  );
};

export default Footer;
