import React from 'react';

const StepCard: React.FC<{ number: string; title: string; description: string; }> = ({ number, title, description }) => (
  <div className="relative">
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-indigo-900/50">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed max-w-sm">{description}</p>
    </div>
  </div>
);

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-[#0a0a1a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-800 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-indigo-600/10 border border-indigo-500/20 rounded-full mb-6">
            <span className="text-indigo-400 text-sm font-semibold">SIMPLE 3-STEP PROCESS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            From idea to reality in minutes
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Our intuitive platform makes professional AI content creation accessible to everyone, regardless of technical expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting lines for desktop */}
          <div className="hidden md:block absolute top-8 left-[16.666%] right-[16.666%] h-0.5 bg-linear-to-r from-indigo-600 via-indigo-500 to-indigo-600">
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-indigo-400 to-transparent animate-pulse"></div>
          </div>

          <StepCard 
            number="1"
            title="Describe Your Vision"
            description="Simply describe what you want to create using natural language. Our AI understands context, style preferences, and creative intent to interpret your vision accurately."
          />
          
          <StepCard 
            number="2"
            title="AI Generates Options"
            description="Our advanced models generate multiple high-quality variations in seconds. Choose from different AI engines optimized for photorealism, illustration, or artistic styles."
          />
          
          <StepCard 
            number="3"
            title="Refine & Download"
            description="Fine-tune your results with our powerful editing tools. Adjust details, upscale resolution, or generate variations. Export in any format you need for your workflow."
          />
        </div>

        <div className="mt-16 text-center">
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-xl shadow-indigo-900/30 active:scale-95">
            Start Creating Now
          </button>
          <p className="mt-4 text-sm text-slate-500">
            Join 50,000+ creators already using VisionForge AI
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
