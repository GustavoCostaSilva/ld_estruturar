
import React, { useEffect, useRef, useMemo } from 'react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<HTMLDivElement[]>([]);

  // Memoize random particle properties to avoid re-renders
  const particlesData = useMemo(() => {
    return [...Array(30)].map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.05 + 0.02,
      opacity: Math.random() * 0.4 + 0.1,
      offset: Math.random() * 100,
    }));
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    // Only add mouse interaction on desktop to save battery on mobile
    if (window.matchMedia("(min-width: 768px)").matches) {
        window.addEventListener('mousemove', handleMouseMove);
    }

    let animationFrameId: number;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = (Date.now() - startTime) * 0.001;

      particlesRef.current.forEach((el, i) => {
        if (!el) return;
        const data = particlesData[i];
        
        // Base floating motion (upwards)
        let currentY = (data.y - elapsed * data.speed * 50) % 100;
        if (currentY < 0) currentY += 100;
        
        const currentX = (data.x + Math.sin(elapsed + data.offset) * 2) % 100;

        // Mouse interaction (Desktop only)
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect && window.innerWidth > 768) {
          const px = (currentX / 100) * rect.width;
          const py = (currentY / 100) * rect.height;
          
          const dx = px - mouseRef.current.x;
          const dy = py - mouseRef.current.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const radius = 250; // Interaction radius

          let offsetX = 0;
          let offsetY = 0;

          if (distance < radius) {
            const force = (radius - distance) / radius;
            const strength = 40; // Repulsion strength
            offsetX = (dx / distance) * force * strength;
            offsetY = (dy / distance) * force * strength;
          }

          el.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        } else {
             el.style.transform = `translate(0px, 0px)`;
        }
        
        el.style.left = `${currentX}%`;
        el.style.top = `${currentY}%`;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particlesData]);

  return (
    <header ref={containerRef} className="relative h-[100dvh] w-full bg-surface-black overflow-hidden flex flex-col lg:flex-row">
      
      {/* ==============================================
          MOBILE BACKGROUND (Immersive Image)
          ============================================== */}
      <div className="absolute inset-0 lg:hidden z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center animate-ken-burns-mobile"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=1000')" }}
          ></div>
          {/* Heavy gradient for text readability on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-black/20"></div>
      </div>

      {/* 1. Architectural Mesh Background (Shared) */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none" 
           style={{ 
             backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, 
             backgroundSize: '50px 50px' 
           }}>
      </div>

      {/* 2. Interactive Particles System */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particlesData.map((data, i) => (
          <div 
            key={i}
            ref={el => { if (el) { particlesRef.current[i] = el; } }}
            className="absolute rounded-full bg-primary/40 blur-[1px] will-change-transform"
            style={{
              width: `${data.size}px`,
              height: `${data.size}px`,
              opacity: data.opacity,
            }}
          />
        ))}
      </div>

      {/* Decorative Brand Watermark (Desktop Only) */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 select-none pointer-events-none opacity-[0.015] z-0 hidden lg:block">
        <h2 className="font-display text-[25vw] font-black text-white leading-none uppercase tracking-tighter">Estruturar</h2>
      </div>

      {/* ==============================================
          LEFT COLUMN - CONTENT
          ============================================== */}
      <div className="relative z-10 w-full lg:w-[45%] h-full flex flex-col justify-end lg:justify-center px-6 md:px-16 lg:px-24 pb-24 lg:pb-0 pt-20 lg:pt-20">
        <div className="animate-fade-in">
          {/* Subtitle Group */}
          <div className="flex items-center gap-3 mb-6 md:mb-10">
            <span className="h-px w-8 md:w-10 bg-primary"></span>
            <span className="text-primary font-bold tracking-[0.4em] md:tracking-[0.6em] uppercase text-[9px] md:text-[10px] shadow-black drop-shadow-md">
              Arquitetura de Precisão
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[1.0] md:leading-[0.9] font-bold mb-6 md:mb-10 drop-shadow-2xl">
            Onde o Luxo <br />
            Se Torna <br />
            <span className="text-gold-gradient italic font-light">Estrutural</span>.
          </h1>

          <p className="max-w-md text-gray-300 md:text-gray-400 text-sm md:text-xl font-light leading-relaxed mb-8 md:mb-16 border-l border-white/30 md:border-white/10 pl-6 drop-shadow-lg">
            Transformando a solidez do metal e a transparência do vidro em experiências espaciais exclusivas.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-8">
            <a 
              href="#contato" 
              className="group relative h-14 md:h-16 px-6 md:px-12 flex items-center justify-center bg-primary overflow-hidden rounded-full transition-all duration-500 hover:scale-[1.05] active:scale-95 shadow-xl shadow-primary/10"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                   style={{ backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`, backgroundSize: '8px 8px' }}></div>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shine"></div>
              <span className="relative z-10 text-background-dark font-black text-[10px] md:text-[11px] tracking-[0.25em] uppercase whitespace-nowrap">
                Consultoria
              </span>
            </a>
            
            <a 
              href="#projetos" 
              className="group relative h-14 md:h-16 px-6 md:px-10 flex items-center justify-center text-white overflow-hidden rounded-full border border-white/20 md:border-white/15 hover:border-primary/50 transition-all duration-500 bg-black/20 md:bg-white/0 hover:bg-white/5 active:bg-white/10 backdrop-blur-sm md:backdrop-blur-0"
            >
              <div className="relative z-10 flex items-center gap-3 md:gap-4">
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] group-hover:text-primary transition-colors whitespace-nowrap">
                  Portfólio
                </span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:text-primary transition-all">
                  arrow_forward
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* ==============================================
          RIGHT COLUMN - VISUAL SHOWCASE (Desktop Only)
          ============================================== */}
      <div className="hidden lg:block relative w-[55%] h-full bg-surface-dark overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center animate-ken-burns scale-110"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=2000')" }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-r from-surface-black via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="absolute top-[25%] right-[15%] animate-float">
          <div className="bg-black/60 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] max-w-xs shadow-2xl overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0"></div>
            <div className="text-primary text-4xl mb-4">
              <span className="material-symbols-outlined text-5xl">architecture</span>
            </div>
            <h4 className="text-white font-display text-xl mb-3 font-semibold">Engenharia BIM</h4>
            <p className="text-gray-400 text-xs font-light leading-relaxed">
              Modelagem de precisão milimétrica garantindo a compatibilidade total entre metalúrgica e acabamentos finos.
            </p>
          </div>
        </div>

        <div className="absolute bottom-12 right-12 flex flex-col items-center gap-4">
          <span className="text-white/40 text-[9px] uppercase tracking-[0.5em] vertical-text mb-4 font-bold">Scroll Down</span>
          <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </div>

      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }

        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .group-hover\\:animate-shine {
          animation: shine 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes ken-burns {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
        .animate-ken-burns {
          animation: ken-burns 30s ease-in-out infinite alternate;
        }
        
        @keyframes ken-burns-mobile {
          from { transform: scale(1.0); }
          to { transform: scale(1.1); }
        }
        .animate-ken-burns-mobile {
          animation: ken-burns-mobile 20s ease-in-out infinite alternate;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1.5s ease-out forwards;
        }
      `}</style>
    </header>
  );
};

export default Hero;
