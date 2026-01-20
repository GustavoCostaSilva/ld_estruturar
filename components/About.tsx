
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-24 md:py-40 relative bg-background-dark" id="sobre">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-12 -left-8 w-24 h-24 border-t-2 border-l-2 border-primary/20"></div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Nossa História</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-10 leading-tight">
              A união perfeita entre <br/>
              <span className="italic text-primary">forma</span> e <span className="italic text-primary">função</span>.
            </h2>
            <div className="space-y-8 text-gray-400 text-lg font-light leading-relaxed">
              <p>
                A <span className="text-white font-semibold">Estruturar</span> nasceu da necessidade de elevar o padrão de acabamentos em Morada Nova e toda a região do Vale do Jaguaribe. Não somos apenas executores; somos parceiros estratégicos na materialização da sua visão arquitetônica.
              </p>
              <p>
                Com uma equipe de artesãos especializados e maquinário de última geração, garantimos que cada corte de vidro, cada ponto de solda metálica e cada encaixe de marcenaria atenda aos rigorosos padrões de qualidade que o mercado de luxo exige.
              </p>
            </div>
            <div className="mt-16 flex flex-wrap items-center gap-16 border-t border-white/5 pt-10">
              <div className="flex flex-col">
                <span className="text-5xl font-display font-black text-white">10+</span>
                <span className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mt-2">Anos de Mercado</span>
              </div>
              <div className="flex flex-col">
                <span className="text-5xl font-display font-black text-white">500+</span>
                <span className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mt-2">Projetos Entregues</span>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-2xl group-hover:bg-primary/10 transition-colors"></div>
            <div className="relative h-[650px] w-full bg-surface-black rounded-xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDdkDPSdcwrOYfOrS66wZhy9JEFMcdEto6Jhw5p_-k3xIoOmNRsVoQ5JhLriFgbKV9iWNGI9h7MGOFsNCP4Bt2XMVi-zr81e3qWK30SnHK93cvtEgqAq7DyTk_0qWqUzQCPLXp2RBEzW7cXbEETKLyfwXOR3xJnN3nAA9dwPNH0Yw0TTFqVD5nHVf44j6nRqGosOLUOcLVRPG0OFgVuYU1dIn6mBTKF83gFDCHWoi0F_3aQRP9ulORC_C7e9fJ3jmnv4U-V86HAK8Hw')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-lg transform translate-y-0 group-hover:-translate-y-4 transition-transform duration-500">
                <p className="font-display italic text-white text-2xl leading-relaxed">
                  "A verdadeira sofisticação reside no detalhe que ninguém vê, mas todos sentem."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
