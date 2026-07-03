import React from 'react';
import stackImage from '../assets/about/Prathmesh_Hero_Image.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 110 110" fill="none">
      <path fill="#3776AB" d="M54.195 9.871c-22.128 0-21.134 9.549-21.134 9.549l-.027 10.024h21.674v3.136H24.318c0 0-14.73 2.102-14.73 21.636 0 19.537 12.87 20.89 12.87 20.89l8.601.127v-12.2s.221-13.882 14.1-13.882h21.942s13.437-.502 13.437-12.82V19.782s1.436-9.911-26.343-9.911zm-11.4 6.786a3.541 3.541 0 1 1 0 7.081 3.541 3.541 0 0 1 0-7.081z"/>
      <path fill="#FFD43B" d="M55.228 100.129c22.127 0 21.134-9.549 21.134-9.549l.027-10.024H54.715v-3.136h30.39c0 0 14.73-2.102 14.73-21.636 0-19.537-12.87-20.89-12.87-20.89l-8.601-.127v12.2s-.221 13.882-14.1 13.882H42.322s-13.437.502-13.437 12.82v16.549s-1.436 9.911 26.343 9.911zm11.4-6.786a3.541 3.541 0 1 1 0-7.081 3.541 3.541 0 0 1 0 7.081z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Python</span>
  </div>
);

const ArduinoIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128" fill="none">
      <path fill="#00979D" d="M64 128c35.346 0 64-28.654 64-64S99.346 0 64 0 0 28.654 0 64s28.654 64 64 64z"/>
      <path fill="#ffffff" d="M43.153 82.164c-11.758 0-21.32-9.562-21.32-21.32 0-11.756 9.562-21.32 21.32-21.32 10.027 0 18.528 6.953 20.785 16.402l2.304 9.689 3.327-9.689c2.257-9.449 10.758-16.402 20.785-16.402 11.758 0 21.32 9.564 21.32 21.32 0 11.758-9.562 21.32-21.32 21.32-10.027 0-18.528-6.953-20.785-16.402l-2.304-9.689-3.327 9.689c-2.258 9.449-10.758 16.402-20.785 16.402zm0-37.16c-8.736 0-15.84 7.104-15.84 15.84 0 8.736 7.104 15.84 15.84 15.84s15.84-7.104 15.84-15.84-7.104-15.84-15.84-15.84zm47.2 0c-8.736 0-15.84 7.104-15.84 15.84 0 8.736 7.104 15.84 15.84 15.84s15.84-7.104 15.84-15.84-7.104-15.84-15.84-15.84zm-47.2 12.825h9.123v6.027h-9.123v9.123h-6.028v-9.123h-9.123v-6.027h9.123v-9.123h6.028v9.123zm47.2 6.027h-15.15v-6.027h15.15v6.027z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Arduino</span>
  </div>
);

const UnityIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128" fill="none">
      <path fill="#ffffff" d="M64 5.3L12.5 35.1v59.6L64 124.5l51.5-29.8V35.1L64 5.3zm42.7 84.7L64 114.6 21.3 90V40.8L64 16.2l42.7 24.6V90z"/>
      <path fill="#ffffff" d="M64 36.3L40.7 49.8v27.1l23.3 13.5 23.3-13.5V49.8L64 36.3zM80.5 72L64 81.6 47.5 72V52.8L64 43.3l16.5 9.5V72z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Unity 2D</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Prathmesh Mishra — Electronics & Computer Engineering Student" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <ArduinoIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <UnityIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
