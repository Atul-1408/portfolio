import React from 'react';
import stackImage from '../assets/about/atul-cartoon.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M63.04 0c-33.09 0-31.06 14.35-31.06 14.35l.04 14.86h31.54v4.46H19.51S0 31.47 0 64.67c0 33.21 17 32.06 17 32.06h10.15V81.82s-.56-17.65 17.37-17.65h29.83s16.48.27 16.48-16.14V14.35S93.85 0 63.04 0zM47.74 9.94c2.81 0 5.09 2.28 5.09 5.09s-2.28 5.09-5.09 5.09-5.09-2.28-5.09-5.09 2.28-5.09 5.09-5.09z" />
      <path fill="#FFD43B" d="M64.96 128c33.09 0 31.06-14.35 31.06-14.35l-.04-14.86H64.44v-4.46h43.99s19.51 2.2 19.51-31.01c0-33.21-17-32.06-17-32.06h-10.15v14.91s.56 17.65-17.37 17.65H53.59s-16.48-.27-16.48 16.14v32.69S34.15 128 64.96 128zm15.3-9.94c-2.81 0-5.09-2.28-5.09-5.09s2.28-5.09 5.09-5.09 5.09 2.28 5.09 5.09-2.28 5.09-5.09 5.09z" />
    </svg>
    <span className="text-xs font-bold text-amber-200/90 uppercase tracking-wider">Python</span>
  </div>
);

const AiMlIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="56" fill="none" stroke="url(#goldGrad)" strokeWidth="4" strokeDasharray="8 6" opacity="0.6" />
      <path fill="url(#goldGrad)" d="M64 24l8.5 25.5L98 58l-25.5 8.5L64 92l-8.5-25.5L30 58l25.5-8.5z" />
      <circle cx="34" cy="30" r="4" fill="#fbbf24" />
      <circle cx="94" cy="98" r="5" fill="#f59e0b" />
      <circle cx="98" cy="34" r="3" fill="#fef08a" />
    </svg>
    <span className="text-xs font-bold text-amber-200/90 uppercase tracking-wider">AI / ML</span>
  </div>
);

const ReactIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <g stroke="#fbbf24" strokeWidth="5.5" fill="none" transform="translate(10, 10)">
        <ellipse cx="54" cy="54" rx="16" ry="48" transform="rotate(30 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="48" transform="rotate(90 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="48" transform="rotate(150 54 54)" />
        <circle cx="54" cy="54" r="8" fill="#fbbf24" />
      </g>
    </svg>
    <span className="text-xs font-bold text-amber-200/90 uppercase tracking-wider">React / Full Stack</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#13161c] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Ambient Golden Light Glows */}
      <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-10 -right-20 w-[450px] h-[450px] bg-yellow-500/10 rounded-full blur-[160px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start relative z-10">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card with Golden Ambient Glow */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_0_50px_rgba(245,158,11,0.25)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500 border border-amber-500/30">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Atul Krishna Thakur — Aspiring Developer & AI/ML Builder" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-amber-400 mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-gray-300"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <AiMlIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <ReactIcon />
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
      <div className="absolute top-10 right-10 md:right-20 text-white opacity-20 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-white opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
