
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  { 
    id: '01', 
    title: 'Consultoria', 
    subtitle: 'Análise Técnica & Viabilidade',
    desc: 'Transformamos conceitos abstratos em diretrizes exatas. Avaliamos a carga estrutural, incidência solar e especificação de materiais.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
    tech_id: 'REQ-01/ALPHA'
  },
  { 
    id: '02', 
    title: 'Engenharia BIM', 
    subtitle: 'Modelagem de Precisão',
    desc: 'Antes de qualquer corte, a obra é construída digitalmente. Compatibilização total entre vidros, metais e alvenaria para erro zero.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop',
    tech_id: 'BIM-MODEL-V2'
  },
  { 
    id: '03', 
    title: 'Manufatura', 
    subtitle: 'Fabricação Industrial',
    desc: 'Cortes a laser, solda TIG e beneficiamento de vidros em nossa planta industrial. Onde a matéria-prima bruta se torna arte.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop',
    tech_id: 'MFG-CNC-04'
  },
  { 
    id: '04', 
    title: 'Instalação', 
    subtitle: 'Montagem Final',
    desc: 'Equipe própria e certificada. Instalação limpa, rápida e segura, seguindo rigorosamente as normas NBR e o cronograma.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    tech_id: 'INST-FINAL-99'
  },
];

const Process: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Desktop: Translada horizontalmente os cards
  // Ajustado para garantir que o último card fique visível
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  
  // Elementos decorativos animados
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scaleBar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="processo" className="bg-surface-black relative">
      
      {/* =========================================
          VERSÃO DESKTOP (Horizontal Sticky Scroll)
          ========================================= */}
      <div ref={targetRef} className="hidden lg:block relative h-[300vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          
          {/* Background Técnico */}
          <div className="absolute inset-0 z-0 opacity-10" 
               style={{ 
                 backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, 
                 backgroundSize: '40px 40px' 
               }}></div>

          {/* Cabeçalho Fixo (Desvanece ao scrollar) */}
          <motion.div 
            style={{ opacity }}
            className="absolute top-24 left-24 z-20 pointer-events-none"
          >
            <div className="flex items-center gap-4 mb-4">
               <span className="w-10 h-px bg-primary"></span>
               <span className="text-primary text-[10px] uppercase font-bold tracking-[0.4em]">Workflow</span>
            </div>
            <h2 className="text-6xl font-display text-white font-bold leading-tight">
              Metodologia <br/>
              <span className="text-gold-gradient italic">Estruturar</span>.
            </h2>
          </motion.div>

          {/* Barra de Progresso Superior */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/10 z-50">
             <motion.div style={{ scaleX: scaleBar, originX: 0 }} className="h-full bg-primary shadow-[0_0_15px_rgba(212,175,53,1)]" />
          </div>

          {/* Track Horizontal */}
          <motion.div style={{ x }} className="flex gap-20 px-24 items-center relative z-10 w-max">
            {/* Espaçador inicial para alinhar com o título */}
            <div className="w-[30vw] flex-shrink-0"></div>

            {steps.map((step, i) => (
              <div key={i} className="relative w-[700px] h-[500px] flex-shrink-0 group perspective-1000">
                <div className="relative h-full w-full bg-surface-dark border border-white/10 rounded-3xl overflow-hidden flex flex-row transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                  
                  {/* Imagem */}
                  <div className="w-1/2 h-full relative overflow-hidden">
                    <img 
                      src={step.image} 
                      alt={step.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    <div className="absolute top-6 left-6 font-display text-8xl text-white/20 font-black">
                      {step.id}
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="w-1/2 p-10 flex flex-col justify-center relative bg-gradient-to-br from-surface-dark to-black">
                    <span className="text-[9px] font-mono text-gray-500 mb-2">{step.tech_id}</span>
                    <h3 className="text-3xl font-display text-white font-bold mb-6">{step.title}</h3>
                    <div className="w-8 h-px bg-primary mb-6 group-hover:w-full transition-all duration-700"></div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8">{step.desc}</p>
                    <span className="text-primary text-[10px] font-bold uppercase tracking-widest">{step.subtitle}</span>
                    
                    {/* Elementos Decorativos de UI */}
                    <div className="absolute bottom-4 right-4 flex gap-1">
                      <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                      <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                      <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
             
             {/* Espaçador final */}
            <div className="w-[10vw] flex-shrink-0"></div>
          </motion.div>
          
          {/* Indicador de Scroll */}
          <div className="absolute bottom-10 left-24 text-white/30 text-[10px] uppercase tracking-widest font-bold flex items-center gap-4">
             <span className="material-symbols-outlined animate-bounce">arrow_forward</span>
             Arraste ou role para explorar
          </div>
        </div>
      </div>

      {/* =========================================
          VERSÃO MOBILE (Vertical List)
          ========================================= */}
      <div className="block lg:hidden py-24 px-6">
        <div className="mb-16">
          <span className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Workflow</span>
          <h2 className="text-white font-display text-4xl font-bold leading-tight">
            Processo de <br/>
            <span className="text-gold-gradient italic">Excelência</span>.
          </h2>
        </div>

        <div className="space-y-12">
          {steps.map((step, i) => (
            <div key={i} className="group relative">
              {/* Linha conectora */}
              {i !== steps.length - 1 && (
                <div className="absolute left-[27px] top-16 bottom-[-48px] w-px bg-white/10 z-0"></div>
              )}

              <div className="relative z-10 bg-surface-dark border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="h-48 w-full relative overflow-hidden">
                   <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent"></div>
                   <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded border border-white/10">
                     <span className="text-primary font-bold font-mono text-xs">{step.id}</span>
                   </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl text-white font-display font-bold mb-2">{step.title}</h3>
                  <span className="text-primary/80 text-[10px] uppercase font-bold tracking-widest block mb-4">{step.subtitle}</span>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Process;
