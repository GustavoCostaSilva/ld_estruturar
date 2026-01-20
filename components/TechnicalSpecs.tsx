
import React from 'react';

const TechnicalSpecs: React.FC = () => {
  return (
    <section className="py-32 bg-background-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl reveal reveal-scale">
            <img 
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover" 
              alt="Industrial Precision" 
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
            <div className="absolute bottom-12 right-12 bg-white/10 backdrop-blur-xl p-8 border border-white/10 rounded-2xl reveal reveal-up delay-300">
              <span className="text-white font-display text-4xl block font-bold mb-1">0.01mm</span>
              <span className="text-primary text-[10px] uppercase font-bold tracking-widest">Margem de Precisão</span>
            </div>
          </div>

          <div className="order-1 lg:order-2 reveal reveal-up">
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase mb-4 block">Excelência Técnica</span>
            <h2 className="text-white font-display text-4xl md:text-5xl font-bold mb-8">Engenharia de <br/> <span className="text-gold-gradient italic">Alto Padrão</span></h2>
            
            <div className="space-y-10">
              <div className="flex gap-6 reveal reveal-up delay-100">
                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-bold">01</div>
                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">Corte a Laser de Fibra</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Utilizamos tecnologia laser de última geração para cortes metálicos com acabamento cirúrgico.</p>
                </div>
              </div>
              
              <div className="flex gap-6 reveal reveal-up delay-200">
                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-bold">02</div>
                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">Vidros Inteligentes</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Parceria com as maiores usinas de vidro do país para fornecimento de vidros seletivos e baixo emissivos.</p>
                </div>
              </div>

              <div className="flex gap-6 reveal reveal-up delay-300">
                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-bold">03</div>
                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">Solda TIG Profissional</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Acabamento invisível em estruturas de aço inox e alumínio, garantindo estética impecável.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSpecs;