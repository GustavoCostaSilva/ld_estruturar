
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    id: '01',
    title: 'Vidros de Performance',
    subtitle: 'Transparência & Engenharia Térmica',
    description: 'Desenvolvimento de fachadas glazing e coberturas de vidro com foco em eficiência energética e segurança estrutural.',
    specs: ['Laminados Térmicos', 'Controle Solar (E-Low)', 'Vidros Extra-Clear', 'Estanqueidade NBR'],
    image: 'https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&q=80&w=1200',
    iso: 'ISO 400',
    aperture: 'f/2.8'
  },
  {
    id: '02',
    title: 'Estruturas Metálicas',
    subtitle: 'Conexões de Alta Precisão',
    description: 'Execução de elementos estruturais complexos onde o aço se torna parte do design, com soldas imperceptíveis e acabamento industrial.',
    specs: ['Aço Corten & Inox', 'Solda TIG Cirúrgica', 'Pintura Eletrostática', 'Vãos Livres Extremos'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
    iso: 'ISO 800',
    aperture: 'f/4.0'
  },
  {
    id: '03',
    title: 'Marcenaria de Luxo',
    subtitle: 'Texturas Nobres & Funcionais',
    description: 'Mobiliário planejado que integra tecnologia oculta e acabamentos manuais para criar ambientes de acolhimento sofisticado.',
    specs: ['Madeiras de Reuso', 'Ferragens Austríacas', 'Acabamento em Laca', 'Sistemas Touch-to-Open'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    iso: 'ISO 200',
    aperture: 'f/1.8'
  },
  {
    id: '04',
    title: 'Peles Arquitetônicas',
    subtitle: 'Volumetria & Proteção',
    description: 'Revestimentos externos em ACM, brises e painéis ripados que definem a identidade visual da obra e protegem a estrutura.',
    specs: ['Brises de Alumínio', 'ACM de Alta Resistência', 'Ripados de Polímero', 'Instalação Click-System'],
    image: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&q=80&w=1200',
    iso: 'ISO 100',
    aperture: 'f/5.6'
  }
];

const Services: React.FC = () => {
  const [activeId, setActiveId] = useState(0);

  // Manipulador de clique para Mobile (para substituir o hover)
  const handleInteraction = (idx: number) => {
    setActiveId(idx);
  };

  return (
    <section className="bg-surface-black relative min-h-screen overflow-hidden flex flex-col" id="servicos">
      {/* Background Grid Sutil */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
           style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '60px 60px' }}></div>

      <div className="flex flex-col lg:flex-row flex-1 relative z-10">
        
        {/* ==============================================
            LADO ESQUERDO: Navegação e Informação
           ============================================= */}
        <div className="w-full lg:w-1/2 p-6 md:p-16 lg:p-24 flex flex-col justify-center bg-surface-black/90 backdrop-blur-sm z-20">
          
          <div className="mb-12 md:mb-16 mt-16 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-4 md:mb-6"
            >
              <span className="h-[1px] w-8 md:w-12 bg-primary"></span>
              <span className="text-primary text-[9px] md:text-[10px] font-bold uppercase tracking-[0.5em]">Expertise Técnica</span>
            </motion.div>
            <h2 className="text-white font-display text-4xl md:text-6xl font-bold leading-tight">
              Especialidades em <br />
              <span className="text-gold-gradient italic">Alta Fidelidade.</span>
            </h2>
          </div>

          <div className="space-y-6 md:space-y-8 relative">
            {/* Linha Guia Vertical (apenas desktop) */}
            <div className="absolute left-[7px] top-4 bottom-4 w-[1px] bg-white/5 hidden md:block"></div>

            {services.map((service, idx) => (
              <div 
                key={service.id}
                onMouseEnter={() => window.innerWidth > 1024 && handleInteraction(idx)}
                onClick={() => handleInteraction(idx)}
                className="group cursor-pointer relative pl-0 md:pl-16 transition-all duration-500"
              >
                {/* Indicador Ativo (Desktop) */}
                <div className={`absolute left-[3px] top-2 w-[9px] h-[9px] rounded-full border transition-all duration-500 hidden md:block z-10
                  ${activeId === idx ? 'bg-primary border-primary shadow-[0_0_10px_#d4af35]' : 'bg-surface-black border-white/20'}
                `}></div>

                {/* Conteúdo do Item */}
                <div className={`flex flex-col gap-2 p-4 md:p-0 rounded-xl md:rounded-none transition-all duration-500 ${activeId === idx ? 'bg-white/5 md:bg-transparent border md:border-none border-white/10' : 'bg-transparent border border-transparent'}`}>
                   <div className="flex items-center gap-4">
                      <span className={`font-mono text-xs transition-colors duration-500 ${activeId === idx ? 'text-primary' : 'text-gray-700'}`}>
                        {service.id}
                      </span>
                      <h3 className={`font-display text-xl md:text-3xl font-bold transition-all duration-500 tracking-tight ${activeId === idx ? 'text-white' : 'text-gray-500 group-hover:text-gray-400'}`}>
                        {service.title}
                      </h3>
                   </div>
                   
                   <AnimatePresence mode="wait">
                     {activeId === idx && (
                       <motion.div 
                         initial={{ opacity: 0, height: 0 }}
                         animate={{ opacity: 1, height: 'auto' }}
                         exit={{ opacity: 0, height: 0 }}
                         transition={{ duration: 0.3 }}
                         className="overflow-hidden"
                       >
                          <div className="pt-2 md:pt-4 border-l-0 md:border-l border-primary/20 md:pl-6 md:ml-1">
                            
                            {/* Mobile Image Preview (Inside Accordion) */}
                            <div className="block lg:hidden w-full h-40 rounded-lg overflow-hidden mb-4 relative">
                                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                            </div>

                            <p className="text-gray-400 font-light leading-relaxed max-w-md text-sm mb-6">
                              {service.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {service.specs.map(spec => (
                                <span key={spec} className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[9px] text-gray-300 uppercase tracking-widest font-bold">
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </div>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==============================================
            LADO DIREITO: Visor Arquitetônico (Desktop Only)
           ============================================== */}
        <div className="hidden lg:block w-1/2 relative overflow-hidden bg-[#050505] border-l border-white/5 h-screen sticky top-0">
           
           {/* Scanline Effect */}
           <div className="absolute top-0 left-0 w-full h-1 bg-primary/30 z-30 animate-scan pointer-events-none blur-[1px]"></div>
           
           {/* Tech Overlays (HUD) */}
           <div className="absolute inset-0 z-20 pointer-events-none p-8 md:p-12 flex flex-col justify-between">
              {/* Top Row */}
              <div className="flex justify-between items-start opacity-60">
                <div className="border-t border-l border-white/30 w-8 h-8"></div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] font-mono text-primary bg-primary/10 px-2 py-1 rounded mb-1">LIVE VIEW</span>
                  <span className="text-[9px] font-mono text-white/50 tracking-widest">CAM-0{activeId + 1}</span>
                </div>
                <div className="border-t border-r border-white/30 w-8 h-8"></div>
              </div>
              
              {/* Center Crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40px] h-[40px] opacity-20">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white"></div>
                <div className="absolute left-1/2 top-0 h-full w-px bg-white"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 border border-primary rounded-full"></div>
              </div>

              {/* Bottom Row */}
              <div className="flex justify-between items-end opacity-60">
                <div className="border-b border-l border-white/30 w-8 h-8"></div>
                
                {/* Dynamic Data Display */}
                <div className="flex gap-8 text-[9px] font-mono text-white/70">
                  <div className="flex flex-col">
                     <span className="text-gray-500">APERTURE</span>
                     <span>{services[activeId].aperture}</span>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-gray-500">ISO</span>
                     <span>{services[activeId].iso}</span>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-gray-500">SHUTTER</span>
                     <span>1/200</span>
                  </div>
                </div>

                <div className="border-b border-r border-white/30 w-8 h-8"></div>
              </div>
           </div>

           {/* Noise Texture Overlay */}
           <div className="absolute inset-0 z-10 opacity-[0.07] pointer-events-none" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
           ></div>

           {/* The Image */}
           <AnimatePresence mode="popLayout">
             <motion.div
               key={activeId}
               initial={{ opacity: 0, scale: 1.15 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Quart Ease for cinematic feel
               className="absolute inset-0 w-full h-full"
             >
                {/* Gradient Vignette */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60 z-10"></div>
                
                <img 
                  src={services[activeId].image} 
                  alt={services[activeId].title}
                  className="w-full h-full object-cover"
                />
             </motion.div>
           </AnimatePresence>
        </div>
      </div>

      <style>{`
        .text-gold-gradient {
          background: linear-gradient(135deg, #d4af35 0%, #f3d87e 50%, #d4af35 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
        .bg-radial-gradient {
          background: radial-gradient(circle, transparent 40%, rgba(0,0,0,0.8) 100%);
        }
      `}</style>
    </section>
  );
};

export default Services;
