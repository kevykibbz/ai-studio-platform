"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState('image');

  const mainFeatures = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: 'AI Image Generation',
      description: 'Create stunning visuals from text prompts using state-of-the-art AI models. From photorealistic images to artistic masterpieces.',
      gradient: 'from-indigo-600/20 to-purple-600/20',
      stats: ['10M+ Images', '50+ Styles', '4K Resolution'],
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Video Creation',
      description: 'Transform ideas into dynamic video content. Generate animations, transitions, and effects with AI-powered video synthesis.',
      gradient: 'from-purple-600/20 to-pink-600/20',
      stats: ['HD Quality', '60 FPS', 'Custom Length'],
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      title: 'Advanced Editing',
      description: 'Fine-tune your creations with precision tools. Adjust colors, styles, and elements with intuitive controls.',
      gradient: 'from-cyan-600/20 to-blue-600/20',
      stats: ['Smart Tools', 'Layers', 'Real-time'],
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      title: 'Cloud Storage',
      description: 'Securely store and access your creations from anywhere. Organize projects with smart folders and tags.',
      gradient: 'from-emerald-600/20 to-teal-600/20',
      stats: ['Unlimited Storage', 'Auto Backup', 'Fast Access'],
    },
  ];

  const advancedFeatures = [
    {
      title: 'Batch Processing',
      description: 'Generate multiple variations simultaneously',
      icon: '⚡',
    },
    {
      title: 'Style Transfer',
      description: 'Apply artistic styles to your images',
      icon: '🎨',
    },
    {
      title: 'API Access',
      description: 'Integrate AI generation into your apps',
      icon: '🔌',
    },
    {
      title: 'Custom Models',
      description: 'Train models on your own data',
      icon: '🤖',
    },
    {
      title: 'Team Collaboration',
      description: 'Work together in real-time',
      icon: '👥',
    },
    {
      title: 'Version History',
      description: 'Track and restore previous versions',
      icon: '📜',
    },
  ];

  const comparisonFeatures = {
    image: [
      { name: 'Text-to-Image', free: true, pro: true, enterprise: true },
      { name: 'Image Upscaling', free: '2x', pro: '4x', enterprise: '8x' },
      { name: 'Style Presets', free: '10', pro: '50+', enterprise: 'Unlimited' },
      { name: 'Batch Generation', free: false, pro: true, enterprise: true },
      { name: 'Custom Models', free: false, pro: false, enterprise: true },
      { name: 'API Access', free: false, pro: 'Limited', enterprise: 'Unlimited' },
    ],
    video: [
      { name: 'Text-to-Video', free: true, pro: true, enterprise: true },
      { name: 'Video Length', free: '5s', pro: '30s', enterprise: '5min' },
      { name: 'Resolution', free: '720p', pro: '1080p', enterprise: '4K' },
      { name: 'Frame Rate', free: '24fps', pro: '60fps', enterprise: '120fps' },
      { name: 'Effects Library', free: '20', pro: '100+', enterprise: 'Unlimited' },
      { name: 'Export Formats', free: 'MP4', pro: 'MP4, MOV', enterprise: 'All Formats' },
    ],
  };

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
              <span className="text-white">Features</span>
            </div>

            {/* Hero Content */}
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-linear-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Powerful Features for Creative Minds
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                Everything you need to bring your creative vision to life with cutting-edge AI technology
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="/register">
                  <Button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 h-12 text-base font-semibold">
                    Start Creating Free
                  </Button>
                </Link>
                <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 h-12 text-base">
                  View Pricing
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Features Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {mainFeatures.map((feature, index) => (
                <div key={index} className="relative group">
                  <div className={`absolute inset-0 bg-linear-to-br ${feature.gradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300`}></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-indigo-500/50 transition-all duration-300">
                    <div className="flex items-start gap-6">
                      <div className="shrink-0 w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                        <p className="text-slate-400 leading-relaxed mb-6">{feature.description}</p>
                        <div className="flex flex-wrap gap-3">
                          {feature.stats.map((stat, idx) => (
                            <span
                              key={idx}
                              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300"
                            >
                              {stat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advanced Features */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-indigo-950/10 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Advanced Capabilities
              </h2>
              <p className="text-xl text-slate-400">
                Professional tools designed for power users
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advancedFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="group p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Compare Plans
              </h2>
              <p className="text-xl text-slate-400 mb-8">
                Choose the right plan for your creative needs
              </p>
              
              {/* Tab Selector */}
              <div className="inline-flex p-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                <button
                  onClick={() => setActiveTab('image')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === 'image'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Image Features
                </button>
                <button
                  onClick={() => setActiveTab('video')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === 'video'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Video Features
                </button>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-6 font-bold text-white">Feature</th>
                      <th className="text-center p-6 font-bold text-white">Free</th>
                      <th className="text-center p-6 font-bold text-white">Pro</th>
                      <th className="text-center p-6 font-bold text-indigo-400">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures[activeTab as 'image' | 'video'].map((feature, index) => (
                      <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-6 text-slate-300">{feature.name}</td>
                        <td className="p-6 text-center text-slate-400">
                          {typeof feature.free === 'boolean' ? (
                            feature.free ? (
                              <span className="text-emerald-400">✓</span>
                            ) : (
                              <span className="text-slate-600">−</span>
                            )
                          ) : (
                            feature.free
                          )}
                        </td>
                        <td className="p-6 text-center text-slate-300">
                          {typeof feature.pro === 'boolean' ? (
                            feature.pro ? (
                              <span className="text-emerald-400">✓</span>
                            ) : (
                              <span className="text-slate-600">−</span>
                            )
                          ) : (
                            feature.pro
                          )}
                        </td>
                        <td className="p-6 text-center text-white font-medium">
                          {typeof feature.enterprise === 'boolean' ? (
                            feature.enterprise ? (
                              <span className="text-emerald-400">✓</span>
                            ) : (
                              <span className="text-slate-600">−</span>
                            )
                          ) : (
                            feature.enterprise
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-r from-indigo-600/30 via-purple-600/30 to-pink-600/30 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                  Join thousands of creators using {siteConfig.name} to bring their visions to life with AI
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link href="/register">
                    <Button className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-8 h-14 text-lg font-semibold shadow-lg shadow-indigo-600/30">
                      Start Free Trial
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 h-14 text-lg">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
