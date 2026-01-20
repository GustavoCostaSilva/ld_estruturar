
import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section className="py-24 md:py-48 relative bg-surface-black overflow-hidden" id="contato">
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      <div className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-gradient-to-b md:bg-gradient-to-l from-[#111] to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center">
          
          {/* LADO ESQUERDO: Copywriting */}
          <div className="reveal reveal-up">
            <div className="flex items-center gap-3 mb-6">
               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></span>
               <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">Convite Exclusivo</span>
            </div>
            
            <h2 className="text-white font-display text-4xl md:text-6xl font-bold mb-8 leading-none">
              Acervo <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af35] via-[#f3d87e] to-[#d4af35] italic font-light">
                Privado
              </span>.
            </h2>
            
            <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed mb-12 max-w-lg border-l border-white/10 pl-6">
              Acesso restrito a lotes remanescentes de grandes obras, vidros especiais fora de catálogo e perfis metálicos com condições comerciais de atacado.
            </p>

            <div className="space-y-6 mb-12">
               {[
                 { title: "Vidros de Performance", desc: "Sobras de fachadas glazing e laminados." },
                 { title: "Perfis em Inox & Corten", desc: "Retalhos nobres para design de interiores." },
                 { title: "Oportunidades Relâmpago", desc: "Prioridade zero em materiais de demolição controlada." }
               ].map((item, idx) => (
                 <div key={idx} className="flex gap-4 group">
                    <div className="mt-1 w-6 h-6 flex-shrink-0 rounded-full border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-primary/50 group-hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[10px]">check</span>
                    </div>
                    <div>
                      <h4 className="text-white font-display text-lg leading-none mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-xs font-medium uppercase tracking-wide">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
               <a 
                 href="https://chat.whatsapp.com/seu-link-de-convite" 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group relative px-8 py-4 bg-primary rounded-lg overflow-hidden flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,53,0.15)] hover:shadow-[0_0_50px_rgba(212,175,53,0.4)] transition-all duration-500"
               >
                 <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                 <span className="material-symbols-outlined text-background-dark text-xl relative z-10">lock_open</span>
                 <span className="text-background-dark font-black text-xs uppercase tracking-[0.2em] relative z-10">Solicitar Acesso VIP</span>
               </a>
               
               <div className="flex items-center gap-4 px-4 justify-center sm:justify-start">
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border border-background-dark bg-gray-800 flex items-center justify-center text-[8px] text-gray-500">
                        <span className="material-symbols-outlined text-sm">person</span>
                      </div>
                    ))}
                 </div>
                 <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                   +120 Membros Ativos
                 </span>
               </div>
            </div>
          </div>

          {/* LADO DIREITO: Cartão 3D Interativo */}
          <div className="relative flex justify-center lg:justify-end reveal reveal-scale delay-200 mt-8 lg:mt-0">
             <TiltCard />
          </div>

        </div>
      </div>
    </section>
  );
};

const TiltCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    // Disable detailed tilt on mobile to save performance
    if (window.innerWidth < 768) return;

    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    x.set(clientX - left - width / 2);
    y.set(clientY - top - height / 2);
  }

  const rotateX = useTransform(mouseY, [-200, 200], [15, -15]);
  const rotateY = useTransform(mouseX, [-200, 200], [-15, 15]);

  return (
    <div className="relative perspective-1000 group" onMouseMove={onMouseMove} onMouseLeave={() => { x.set(0); y.set(0); }}>
      
      {/* Glow Behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[400px] bg-primary/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-primary/30 transition-colors duration-500"></div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-[300px] h-[460px] md:w-[340px] md:h-[520px] bg-black/80 backdrop-blur-2xl rounded-[20px] border border-white/10 shadow-2xl overflow-hidden"
      >
        {/* Card Content Layer */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between" style={{ transform: "translateZ(50px)" }}>
           
           {/* Header */}
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
               <svg viewBox="0 0 100 115" className="w-6 h-6 fill-primary"><path d="M82 32L50 14L18 32V82L50 100L82 82V70H45V60H75V50H45V40H82V32Z"/></svg>
             </div>
             <span className="text-[10px] text-white/40 font-mono tracking-widest border border-white/10 px-2 py-1 rounded">No. 000182</span>
           </div>

           {/* Chip Graphic */}
           <div className="w-12 h-16 rounded bg-gradient-to-tr from-[#d4af35] to-[#f3d87e] opacity-80 relative overflow-hidden">
             <div className="absolute inset-0 border border-black/20 opacity-50" style={{ backgroundImage: "linear-gradient(45deg, transparent 45%, #000 45%, #000 55%, transparent 55%)", backgroundSize: "4px 4px" }}></div>
           </div>

           {/* Body */}
           <div className="text-center space-y-2">
             <h3 className="text-2xl font-display text-white tracking-widest uppercase">MEMBER</h3>
             <p className="text-[10px] text-primary font-bold tracking-[0.4em] uppercase">Private Access</p>
           </div>

           {/* Footer */}
           <div className="space-y-4">
             <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
             <div className="flex justify-between text-[8px] text-gray-500 font-mono uppercase tracking-widest">
               <span>Valid Thru: ∞</span>
               <span>Auth: STR-KEY</span>
             </div>
             <div className="w-full h-8 bg-white/5 rounded flex items-center px-2 gap-2">
               {[...Array(12)].map((_, i) => (
                 <div key={i} className={`h-4 w-1 bg-gray-600 ${i % 3 === 0 ? 'bg-primary' : ''}`}></div>
               ))}
             </div>
           </div>
        </div>

        {/* Shine Effect */}
        <motion.div 
           className="absolute inset-0 z-50 pointer-events-none"
           style={{
             background: useMotionTemplate`radial-gradient(
               circle at ${mouseX}px ${mouseY}px,
               rgba(255,255,255,0.1),
               transparent 80%
             )`
           }}
        />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      </motion.div>
    </div>
  );
}

export default Contact;
