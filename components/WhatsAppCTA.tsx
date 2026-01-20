
import React from 'react';

const WhatsAppCTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background-dark border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 grayscale mix-blend-overlay"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="bg-surface-black/80 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[2rem] shadow-2xl overflow-hidden relative group">
          
          {/* Decorative Gold Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            <div className="text-center lg:text-left lg:w-3/5">
               <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Online Agora</span>
               </div>
               
               <h2 className="font-display text-3xl md:text-5xl text-white font-bold mb-6 leading-tight">
                 Agilidade no seu <br/>
                 <span className="text-gold-gradient italic">Orçamento</span>
               </h2>
               
               <p className="text-gray-400 font-light text-lg leading-relaxed">
                 Envie fotos do local, medidas preliminares ou seu projeto arquitetônico diretamente para nossa equipe técnica. Resposta rápida e personalizada.
               </p>
            </div>

            <div className="lg:w-2/5 flex flex-col items-center justify-center relative">
               {/* Pulse Effect around Button */}
               <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               
               <a 
                 href="https://wa.me/5588999999999" 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="relative z-10 group/btn bg-primary hover:bg-[#25D366] transition-colors duration-500 text-background-dark w-full md:w-auto px-10 py-6 rounded-2xl flex items-center justify-center gap-4 shadow-[0_10px_30px_rgba(212,175,53,0.2)] hover:shadow-[0_10px_40px_rgba(37,211,102,0.3)]"
               >
                  <span className="material-symbols-outlined text-3xl transition-transform duration-300 group-hover/btn:scale-110">chat</span>
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Falar no WhatsApp</span>
                    <span className="font-display font-bold text-lg">Iniciar Conversa</span>
                  </div>
               </a>
               
               <p className="mt-6 text-gray-500 text-xs font-light">
                 Atendimento de Seg. a Sex. das 08h às 18h
               </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppCTA;
