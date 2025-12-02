
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#EBE7DE]">
      
      {/* Introduction / Story */}
      <div className="py-24 px-6 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-16 md:gap-32">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-6xl font-serif text-[#3E2723] leading-tight">
            Cultivado na terra, <br/> moldado à mão.
          </h2>
        </div>
        <div className="md:w-2/3 max-w-2xl">
          <p className="text-lg md:text-xl text-[#5D4037] font-light leading-relaxed mb-8">
            A Origem nasceu da paixão pela lentidão. Acreditamos que o café não é apenas combustível, mas um momento de pausa sagrada. 
          </p>
          <p className="text-lg md:text-xl text-[#5D4037] font-light leading-relaxed mb-8">
            Trabalhamos diretamente com pequenos produtores do cerrado mineiro e artesãos locais. Nossos grãos são torrados semanalmente para frescor máximo, e nossas cerâmicas carregam as digitais de quem as criou.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1200" 
            alt="Coffee Roasting Process" 
            className="w-full h-[400px] object-cover grayscale contrast-[0.9] brightness-110 mt-12"
          />
          <p className="text-sm font-medium uppercase tracking-widest text-[#8D6E63] mt-4">
            Torrefação Origem, Minas Gerais
          </p>
        </div>
      </div>

      {/* Philosophy Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="order-2 lg:order-1 relative h-[500px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&q=80&w=1200" 
             alt="Hands making pottery" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
           />
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#D7CCC8]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-6">Artesanato</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#3E2723] leading-tight">
             Imperfeição <br/> Intencional.
           </h3>
           <p className="text-lg text-[#5D4037] font-light leading-relaxed mb-12 max-w-md">
             Cada caneca é única. Valorizamos o "Wabi-sabi" — a beleza nas marcas do processo, no esmalte que escorre de forma imprevisível e na argila crua que aquece as mãos.
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#3E2723] text-[#F5F2EB]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A1887F] mb-6">A Colheita</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#F5F2EB] leading-tight">
             Respeito ao grão.
           </h3>
           <p className="text-lg text-[#A1887F] font-light leading-relaxed mb-12 max-w-md">
             Nossos cafés pontuam acima de 85 pontos na escala SCA. Torras claras que preservam a acidez das frutas e notas florais, sem o amargor excessivo da queima.
           </p>
        </div>
        <div className="relative h-[500px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=1200" 
             alt="Coffee plant close up" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 brightness-90"
           />
        </div>
      </div>
    </section>
  );
};

export default About;
