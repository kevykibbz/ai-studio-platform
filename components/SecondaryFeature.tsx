import React from 'react';
import Image from 'next/image';

const SecondaryFeature: React.FC = () => {
  return (
    <section className="py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Content */}
          <div className="flex-1 order-2 lg:order-1">
            <div className="inline-block px-4 py-2 bg-indigo-600/10 border border-indigo-500/20 rounded-full mb-6">
              <span className="text-indigo-400 text-sm font-semibold">POWERED BY ADVANCED AI</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
              Transform your ideas into stunning visuals
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Our state-of-the-art AI models understand context, style, and composition to deliver exceptional results every time. From concept art to product photography, your imagination is the only limit.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Intelligent upscaling</h3>
                  <p className="text-slate-400 text-sm">Enhance resolution up to 4K with AI-powered detail reconstruction.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Style transfer</h3>
                  <p className="text-slate-400 text-sm">Apply artistic styles or match reference images with precision.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Batch processing</h3>
                  <p className="text-slate-400 text-sm">Generate multiple variations simultaneously for efficient workflows.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="flex-1 order-1 lg:order-2 w-full">
            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden hero-image-shadow">
                  <Image 
                    src="https://picsum.photos/id/180/400/500" 
                    alt="AI Generated Art" 
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden hero-image-shadow pt-8">
                  <Image 
                    src="https://picsum.photos/id/188/400/500" 
                    alt="AI Generated Art" 
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondaryFeature;
