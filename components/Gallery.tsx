
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

// Dados expandidos com metadados técnicos
const allProjects = [
  {
    id: 1,
    title: 'Edifício Infinity',
    category: 'Vidros',
    location: 'Fortaleza, CE',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    size: '1.200m²'
  },
  {
    id: 2,
    title: 'Residência K',
    category: 'Marcenaria',
    location: 'Eusébio, CE',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=1000',
    size: '450m²'
  },
  {
    id: 3,
    title: 'Escada Escultural',
    category: 'Metais',
    location: 'Russas, CE',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=1000',
    size: 'N/A'
  },
  {
    id: 4,
    title: 'Gourmet Integrado',
    category: 'Marcenaria',
    location: 'Morada Nova, CE',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000',
    size: '80m²'
  },
  {
    id: 5,
    title: 'Fachada Spider',
    category: 'Vidros',
    location: 'Limoeiro, CE',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1550565576-8db79900891d?auto=format&fit=crop&q=80&w=1000',
    size: '300m²'
  },
  {
    id: 6,
    title: 'Mezanino Industrial',
    category: 'Metais',
    location: 'Quixadá, CE',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=80&w=1000',
    size: '120m²'
  }
];

const categories = ['Todos', 'Vidros', 'Metais', 'Marcenaria'];

// --- Skeleton Component ---
// Simula a estrutura do card enquanto carrega
const SkeletonCard: React.FC = () => {
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/5 bg-surface-dark">
      <div className="absolute inset-0 bg-white/5 animate-pulse"></div>
      
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
        {/* Topo Skeleton */}
        <div className="flex justify-between items-start">
          <div className="h-6 w-20 bg-white/10 rounded animate-pulse"></div>
          <div className="h-4 w-10 bg-white/5 rounded animate-pulse"></div>
        </div>

        {/* Base Skeleton */}
        <div className="space-y-4">
          <div className="h-8 w-3/4 bg-white/10 rounded animate-pulse"></div>
          <div className="h-px w-full bg-white/5"></div>
          <div className="flex justify-between items-end">
             <div className="h-3 w-24 bg-white/5 rounded animate-pulse"></div>
             <div className="h-3 w-16 bg-white/5 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProjectCardProps {
  project: typeof allProjects[0];
  setHoveredProject: (id: number | null) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, setHoveredProject }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // --- Parallax Vertical (Scroll) ---
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  // --- Parallax Horizontal/Vertical (Mouse) ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Suaviza o movimento do mouse para um efeito "float"
  const mouseX = useSpring(x, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 50, damping: 20 });

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    if (window.innerWidth < 768) return; // Disable heavy calc on mobile
    
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    // Calcula a posição do mouse relativa ao centro do card
    const xPos = clientX - left - width / 2;
    const yPos = clientY - top - height / 2;
    
    // Move a imagem levemente na direção oposta ao mouse
    x.set(xPos / 25); 
    y.set(yPos / 25);
  }

  function handleMouseEnter() {
    setIsHovered(true);
    setHoveredProject(project.id);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    setHoveredProject(null);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      layout
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
      className="group relative cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={() => setIsHovered(!isHovered)} // Toggle for mobile click
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/5 bg-surface-dark isolate">
        
        {/* Container que lida com o Parallax de Scroll */}
        <motion.div 
          style={{ y: scrollY }} 
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
        >
          {/* Imagem que lida com Zoom e Parallax de Mouse */}
          <motion.img 
            src={project.image} 
            alt={project.title}
            style={{ x: mouseX, y: mouseY }}
            animate={{ 
              scale: isHovered ? 1.15 : 1,
              filter: isHovered ? "brightness(1) grayscale(0%)" : "brightness(0.85) grayscale(100%)"
            }}
            transition={{ duration: 0.8, ease: "easeOut" }} // Transição suave de zoom e filtro
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Overlay Gradiente - Always semi-visible on mobile, changes on desktop hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 md:opacity-60 md:group-hover:opacity-80 transition-opacity duration-500 z-10"></div>

        {/* Conteúdo Flutuante */}
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-20">
          
          {/* Topo: Categoria e Ano - Always visible mobile */}
          <div className="flex justify-between items-start transform md:-translate-y-4 opacity-100 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500">
            <span className="px-3 py-1 bg-primary/90 text-background-dark text-[10px] font-bold uppercase tracking-widest rounded backdrop-blur-md shadow-lg">
              {project.category}
            </span>
            <span className="text-white font-mono text-xs drop-shadow-md">{project.year}</span>
          </div>

          {/* Centro: Botão Ver Detalhes (Pop-in Animation) - Mobile: Hidden unless clicked/active */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <motion.div
               initial={{ scale: 0, opacity: 0 }}
               animate={{ 
                 scale: isHovered ? 1 : 0, 
                 opacity: isHovered ? 1 : 0 
               }}
               transition={{ 
                 type: "spring", 
                 stiffness: 300, 
                 damping: 20, 
                 delay: 0.1 
               }}
             >
               <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md bg-white/10 hover:bg-primary hover:border-primary transition-colors duration-300 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                  <span className="material-symbols-outlined text-white text-2xl group-hover:text-background-dark transition-colors">arrow_outward</span>
               </div>
               <div className="mt-2 text-center">
                 <span className="text-[9px] text-white uppercase tracking-widest font-bold bg-black/50 px-2 py-1 rounded backdrop-blur-sm">Ver Detalhes</span>
               </div>
             </motion.div>
          </div>

          {/* Base: Título e Local - Always visible mobile */}
          <div className="transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
             <h3 className="text-2xl md:text-3xl font-display text-white font-bold mb-2 leading-tight drop-shadow-lg">
               {project.title}
             </h3>
             <div className="h-px w-full md:w-0 md:group-hover:w-full bg-primary transition-all duration-700 mb-3 shadow-[0_0_10px_rgba(212,175,53,0.5)]"></div>
             <div className="flex justify-between items-end opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 md:delay-200">
               <span className="text-gray-300 text-xs font-light">{project.location}</span>
               <span className="text-primary font-mono text-xs font-bold">{project.size}</span>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'Todos' 
    ? allProjects 
    : allProjects.filter(p => p.category === activeCategory);

  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    
    // Inicia simulação de loading
    setIsSimulatingLoad(true);
    
    // Troca a categoria após um delay curto
    setTimeout(() => {
      setActiveCategory(category);
      setIsSimulatingLoad(false);
    }, 600);
  };

  return (
    <section className="py-24 md:py-32 bg-background-dark min-h-screen" id="projetos">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        
        {/* Header da Seção */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
           <div className="reveal reveal-up">
             <div className="flex items-center gap-3 mb-4">
               <span className="h-px w-8 bg-primary"></span>
               <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase">Acervo</span>
             </div>
             <h2 className="text-white font-display text-4xl md:text-6xl font-bold leading-tight">
               Obras <br/>
               <span className="text-gold-gradient italic font-light">Selecionadas</span>.
             </h2>
           </div>

           {/* Filtros de Categoria */}
           <div className="flex flex-wrap gap-2 md:gap-4 reveal reveal-up delay-100 w-full md:w-auto">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => handleCategoryChange(cat)}
                 className={`relative px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                   activeCategory === cat && !isSimulatingLoad
                     ? 'text-background-dark border-primary bg-primary shadow-[0_0_20px_rgba(212,175,53,0.3)]' 
                     : 'text-gray-500 border-white/10 hover:border-white/30 hover:text-white'
                 }`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>

        {/* Grid de Projetos com Skeleton Loader */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode='wait'>
            {isSimulatingLoad ? (
              // Renderiza Skeletons (3 a 6 items para preencher o grid)
              <React.Fragment key="skeletons">
                {[...Array(6)].map((_, i) => (
                   <motion.div
                     key={`skeleton-${i}`}
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 0.3 }}
                   >
                     <SkeletonCard />
                   </motion.div>
                ))}
              </React.Fragment>
            ) : (
              // Renderiza Projetos Reais
              <React.Fragment key="projects">
                {filteredProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    setHoveredProject={setHoveredProject} 
                  />
                ))}
              </React.Fragment>
            )}
          </AnimatePresence>
        </div>

        {/* Botão Ver Mais */}
        <div className="mt-16 md:mt-20 text-center">
           <a href="#" className="inline-flex items-center gap-3 text-gray-500 hover:text-primary transition-colors text-xs font-bold uppercase tracking-[0.2em] group p-4">
             <span className="material-symbols-outlined text-lg transition-transform duration-500 group-hover:rotate-180">add_circle</span>
             <span className="relative">
               Carregar Arquivo Completo
               <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full"></span>
             </span>
           </a>
        </div>

      </div>
    </section>
  );
};

export default Gallery;
