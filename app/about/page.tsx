"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  const stats = [
    { number: '100K+', label: 'AI Creations Generated' },
    { number: '98%', label: 'User Satisfaction Rate' },
    { number: '50+', label: 'Countries Served' },
  ];

  const expertise = [
    {
      title: 'Innovation',
      description: 'Cutting-edge AI technology that pushes the boundaries of creative possibilities.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Reliability',
      description: 'Enterprise-grade infrastructure ensuring 99.9% uptime for your creative workflow.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Scalability',
      description: 'From solo creators to enterprise teams, our platform grows with your needs.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      ),
    },
    {
      title: 'Excellence',
      description: 'Committed to delivering exceptional results that exceed expectations every time.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#050510] text-white">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-white">About Us</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-5xl md:text-7xl font-extrabold mb-16 bg-linear-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              About Us
            </h1>

            {/* Two Column Content */}
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  We believe that AI can empower every creator
                </h2>
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/nnex-GJKwpc91rag-unsplash.jpg"
                    alt="AI Empowerment"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-8">
                {/* Mission Statement Card */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
                        <p className="text-slate-300 leading-relaxed">
                          {siteConfig.name} was founded with a simple mission: to <span className="text-indigo-400 font-semibold">democratize AI-powered creativity</span>. 
                          We understand that great ideas shouldn&apos;t be limited by technical barriers or expensive software.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Features */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3 group cursor-pointer">
                    <div className="shrink-0 w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center mt-1 group-hover:scale-110 transition-transform">
                      <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-semibold text-white">State-of-the-art AI</span> combined with intuitive design for seamless creative workflow
                    </p>
                  </div>

                  <div className="flex items-start gap-3 group cursor-pointer">
                    <div className="shrink-0 w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center mt-1 group-hover:scale-110 transition-transform">
                      <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-semibold text-white">For everyone</span> — from hobbyists to professionals transforming imagination into reality
                    </p>
                  </div>

                  <div className="flex items-start gap-3 group cursor-pointer">
                    <div className="shrink-0 w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center mt-1 group-hover:scale-110 transition-transform">
                      <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-semibold text-white">Enterprise-grade infrastructure</span> with secure cloud storage and advanced capabilities
                    </p>
                  </div>
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="px-4 py-2 bg-indigo-600/10 border border-indigo-500/20 rounded-full text-sm text-indigo-300 font-medium">
                    Image Generation
                  </span>
                  <span className="px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm text-purple-300 font-medium">
                    Video Creation
                  </span>
                  <span className="px-4 py-2 bg-pink-600/10 border border-pink-500/20 rounded-full text-sm text-pink-300 font-medium">
                    Cloud Storage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {expertise.map((item, index) => (
                <div
                  key={index}
                  className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-indigo-500/50 transition-all duration-300"
                >
                  <div className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Image with Stats Overlay */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer">
              <Image
                src="/images/pawel-czerwinski-mQ9ITEx3L-c-unsplash.jpg"
                alt="VisionForge AI Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>
              
              {/* Stats Banner Overlay */}
              <div className="absolute bottom-8 left-0 right-0 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                  <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12">
                    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                      {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                          <div className="text-4xl md:text-5xl font-extrabold mb-2 text-white">
                            {stat.number}
                          </div>
                          <div className="text-slate-200 text-sm md:text-base">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform pointer-events-auto cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-indigo-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to start creating?
            </h2>
            <p className="text-xl text-slate-400 mb-8">
              Join thousands of creators who are already using {siteConfig.name} to bring their visions to life.
            </p>
            <Link href="/register">
              <Button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 h-14 text-lg font-semibold shadow-lg shadow-indigo-600/30">
                Get Started Free
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
