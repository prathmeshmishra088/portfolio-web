import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section className="bg-black pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight uppercase">
            Education
          </h2>
          <p className="text-gray-400 text-base md:text-lg font-semibold max-w-lg mx-auto">
            My academic background and qualifications.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          
          <div 
            data-aos="fade-up"
            data-aos-delay="150"
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_20px_50px_rgba(255,42,42,0.1)] transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="text-white/40 text-xs font-mono font-bold tracking-widest uppercase">
                  {education.graduation}
                </span>
                <span className="bg-[#ff2a2a]/20 text-[#ff2a2a] text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full border border-[#ff2a2a]/30">
                  Diploma
                </span>
              </div>
              <h3 className="text-white text-2xl font-black mb-1 tracking-tight">
                {education.degree}
              </h3>
              <p className="text-gray-300 text-sm font-black tracking-wide mb-6 uppercase">
                {education.institution}
              </p>
              <div className="mb-6">
                 <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">Status:</h4>
                 <p className="text-white/90 text-sm font-medium">{education.cgpa}</p>
              </div>
            </div>
          </div>

          <div 
            data-aos="fade-up"
            data-aos-delay="300"
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_20px_50px_rgba(255,42,42,0.1)] transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="text-white/40 text-xs font-mono font-bold tracking-widest uppercase">
                  2024
                </span>
                <span className="bg-[#ff2a2a]/20 text-[#ff2a2a] text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full border border-[#ff2a2a]/30">
                  School
                </span>
              </div>
              <h3 className="text-white text-2xl font-black mb-1 tracking-tight">
                Secondary School Certificate
              </h3>
              <p className="text-gray-300 text-sm font-black tracking-wide mb-6 uppercase">
                Vidyamandir English High School
              </p>
              <div className="mb-6">
                 <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">Percentage:</h4>
                 <p className="text-white/90 text-sm font-medium">79.60%</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Education;
