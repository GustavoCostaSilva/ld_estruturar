
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Philosophy: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  // Rastreia o scroll relativo a esta seção
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Define velocidades diferentes para cada camada (Parallax)
  const yBackground = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const yGlow = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const yParticles = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // Generate static random data for particles
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-background-dark relative overflow-hidden" id="sobre">
      
      {/* 1. Architectural Wireframe Background (New Layer for Parallax) */}
      <motion.div 
        style={{ y: yBackground }}
        className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none"
      >
        <div 
          className="w-full h-[120%] -top-[10%] absolute bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555679427-1f6dfcce943b?q=80&w=2000&auto=format&fit=crop')" }}
        ></div>
        {/* Overlay para misturar a imagem com o fundo escuro */}
        <div className="absolute inset-0 bg-background-dark/80 mix-blend-multiply"></div>
      </motion.div>

      {/* 2. Smooth Transition Gradients (Top & Bottom) */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-surface-black via-background-dark to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-surface-black via-background-dark to-transparent z-10 pointer-events-none"></div>

      {/* 3. Ambient Gold Particles System with Parallax */}
      <motion.div style={{ y: yParticles }} className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-primary/30 blur-[1px]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
              delay: p.delay
            }}
          />
        ))}
      </motion.div>

      {/* 4. Subtle Background Glow/Spotlight with Parallax */}
      <motion.div 
        style={{ y: yGlow }}
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          
          <div className="lg:w-1/3 reveal reveal-up">
             <div className="flex items-center gap-3 mb-8">
               <span className="h-px w-8 bg-primary/60"></span>
               <h2 className="text-primary font-bold tracking-[0.5em] uppercase text-xs shadow-glow">Nossa Essência</h2>
             </div>
             <h3 className="font-display text-4xl md:text-5xl text-white font-bold leading-tight relative">
               Projetamos para o <span className="italic font-light text-gold-gradient">amanhã</span>, executamos com o rigor de <span className="italic font-light text-primary/80">ontem</span>.
             </h3>
          </div>
          
          <div className="lg:w-2/3 lg:pl-20 relative reveal reveal-up delay-200">
            {/* Styled Gradient Border instead of solid border */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block"></div>

            <div className="space-y-12">
              <p className="text-gray-400 text-2xl font-light leading-relaxed">
                Na <span className="text-white font-medium italic relative inline-block">
                  Estruturar
                  <span className="absolute bottom-1 left-0 w-full h-[1px] bg-primary/40"></span>
                </span>, acreditamos que a arquitetura não é apenas sobre materiais, mas sobre como as pessoas interagem com a luz, a transparência e a solidez.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
                <div className="reveal reveal-up delay-300 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-500">
                    <span className="material-symbols-outlined text-lg">verified_user</span>
                  </div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">A Curadoria</h4>
                  <p className="text-gray-500 font-light leading-relaxed group-hover:text-gray-400 transition-colors">
                    Cada chapa de vidro e cada liga metálica passa por um processo rigoroso de inspeção. Não aceitamos nada menos que a perfeição estrutural.
                  </p>
                </div>
                <div className="reveal reveal-up delay-400 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-500">
                     <span className="material-symbols-outlined text-lg">precision_manufacturing</span>
                  </div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">A Execução</h4>
                  <p className="text-gray-500 font-light leading-relaxed group-hover:text-gray-400 transition-colors">
                    Nossa equipe combina décadas de experiência artesanal com software de modelagem 3D, garantindo que o projeto no papel seja idêntico à realidade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
