"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 px-4 md:px-0 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-125 h-125 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        <div className="flex-1 text-left">
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6 gradient-text">
            Create Professional AI Content at Scale
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mb-8 leading-relaxed">
            VisionForge AI empowers businesses and creators with enterprise-grade generative AI. Generate stunning images, produce engaging videos, and automate your creative workflow with cutting-edge machine learning models.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Link href="/register" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-indigo-900/30 active:scale-95 group">
              Start creating for free
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-500 font-medium">
            {siteConfig.features.freeImagesPerMonth}/mo images for free • No credit card required
          </p>
        </div>

        <div className="flex-1 relative w-full max-w-2xl mx-auto lg:max-w-none h-112.5 md:h-137.5">
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="flex flex-col gap-4">
              <div className="flex-1 rounded-3xl overflow-hidden hero-image-shadow transition-transform hover:scale-[1.02]">
                <Image 
                  src="https://picsum.photos/id/237/600/400" 
                  alt="AI Art 1" 
                  width={600}
                  height={400}
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="h-1/3 rounded-3xl overflow-hidden hero-image-shadow transition-transform hover:scale-[1.02]">
                <Image 
                  src="https://picsum.photos/id/201/600/400" 
                  alt="AI Art 2" 
                  width={600}
                  height={400}
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden hero-image-shadow transition-transform hover:scale-[1.02]">
              <Image 
                src="https://picsum.photos/id/250/600/800" 
                alt="AI Art 3" 
                width={600}
                height={800}
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
