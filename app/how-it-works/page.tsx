"use client";

import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

export default function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Sign Up & Choose Your Plan',
      description: 'Create your free account in seconds. No credit card required to start. Upgrade anytime to unlock advanced features.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      ),
      details: ['Quick registration', 'Email verification', 'Dashboard access', 'Welcome bonus credits'],
      gradient: 'from-indigo-600/20 to-purple-600/20',
    },
    {
      number: '02',
      title: 'Describe Your Vision',
      description: 'Enter a text prompt describing what you want to create. Be as detailed or simple as you like—our AI understands natural language.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      details: ['Natural language input', 'Style selection', 'Advanced parameters', 'Prompt templates'],
      gradient: 'from-purple-600/20 to-pink-600/20',
    },
    {
      number: '03',
      title: 'AI Generates Your Content',
      description: 'Our advanced AI models process your request and generate high-quality images or videos in seconds. Watch the magic happen in real-time.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      details: ['Lightning fast processing', 'Multiple variations', 'Real-time preview', 'Quality guaranteed'],
      gradient: 'from-cyan-600/20 to-blue-600/20',
    },
    {
      number: '04',
      title: 'Refine & Download',
      description: 'Fine-tune your creation with editing tools, generate variations, or upscale to higher resolution. Download when you\'re happy with the result.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      ),
      details: ['Edit & adjust', 'Upscale quality', 'Multiple formats', 'Cloud storage'],
      gradient: 'from-emerald-600/20 to-teal-600/20',
    },
  ];

  const useCases = [
    {
      title: 'Content Creators',
      description: 'Create eye-catching thumbnails, social media graphics, and promotional content',
      icon: '📱',
      examples: ['YouTube thumbnails', 'Instagram posts', 'Blog headers'],
    },
    {
      title: 'Marketers',
      description: 'Generate ad creatives, product visuals, and campaign materials at scale',
      icon: '📊',
      examples: ['Ad campaigns', 'Product mockups', 'Landing pages'],
    },
    {
      title: 'Designers',
      description: 'Rapid prototyping, concept exploration, and design inspiration',
      icon: '🎨',
      examples: ['Mood boards', 'Client concepts', 'Design variations'],
    },
    {
      title: 'Developers',
      description: 'Integrate AI generation into your applications via our API',
      icon: '💻',
      examples: ['App features', 'User content', 'Automation'],
    },
  ];

  const workflow = [
    {
      phase: 'Input',
      items: [
        { label: 'Text Prompt', color: 'indigo' },
        { label: 'Style Selection', color: 'purple' },
        { label: 'Parameters', color: 'pink' },
      ],
    },
    {
      phase: 'Processing',
      items: [
        { label: 'AI Analysis', color: 'cyan' },
        { label: 'Model Execution', color: 'blue' },
        { label: 'Quality Check', color: 'indigo' },
      ],
    },
    {
      phase: 'Output',
      items: [
        { label: 'Preview', color: 'emerald' },
        { label: 'Variations', color: 'teal' },
        { label: 'Download', color: 'green' },
      ],
    },
  ];

  const colorMap: { [key: string]: string } = {
    indigo: 'bg-indigo-600/20 border-indigo-500/30 text-indigo-300',
    purple: 'bg-purple-600/20 border-purple-500/30 text-purple-300',
    pink: 'bg-pink-600/20 border-pink-500/30 text-pink-300',
    cyan: 'bg-cyan-600/20 border-cyan-500/30 text-cyan-300',
    blue: 'bg-blue-600/20 border-blue-500/30 text-blue-300',
    emerald: 'bg-emerald-600/20 border-emerald-500/30 text-emerald-300',
    teal: 'bg-teal-600/20 border-teal-500/30 text-teal-300',
    green: 'bg-green-600/20 border-green-500/30 text-green-300',
  };

  return (
    <div className="min-h-screen bg-[#050510] text-white">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>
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
              <span className="text-white">How It Works</span>
            </div>

            {/* Hero Content */}
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-linear-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                How It Works
              </h1>
              <p className="text-xl text-slate-400 mb-8">
                From idea to creation in just 4 simple steps. See how {siteConfig.name} makes AI-powered creativity accessible to everyone.
              </p>
              <Link href="/register">
                <Button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 h-12 text-base font-semibold">
                  Try It Yourself
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Connection Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute left-20 top-32 w-0.5 h-24 bg-linear-to-b from-indigo-500/50 to-transparent"></div>
                  )}

                  <div className="relative group">
                    <div className={`absolute inset-0 bg-linear-to-r ${step.gradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300`}></div>
                    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-12 hover:border-indigo-500/50 transition-all duration-300">
                      <div className="flex flex-col lg:flex-row gap-8 items-start">
                        {/* Step Number & Icon */}
                        <div className="flex items-center gap-6 lg:flex-col lg:items-center">
                          <div className="text-6xl font-extrabold text-indigo-600/30">
                            {step.number}
                          </div>
                          <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                            {step.icon}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                          <p className="text-slate-400 text-lg leading-relaxed mb-6">
                            {step.description}
                          </p>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {step.details.map((detail, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-slate-300"
                              >
                                <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Visualization */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-indigo-950/10 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                The Complete Workflow
              </h2>
              <p className="text-xl text-slate-400">
                See how your creation moves through our AI pipeline
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {workflow.map((phase, index) => (
                <div key={index} className="relative">
                  {/* Arrow between phases */}
                  {index < workflow.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 z-10">
                      <svg className="w-8 h-8 text-indigo-500/50" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}

                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                    <h3 className="text-2xl font-bold mb-6 text-center">{phase.phase}</h3>
                    <div className="space-y-3">
                      {phase.items.map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-4 border rounded-xl ${colorMap[item.color]} backdrop-blur-sm`}
                        >
                          <div className="font-medium text-center">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Perfect For Every Creator
              </h2>
              <p className="text-xl text-slate-400">
                See how different professionals use {siteConfig.name}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                    {useCase.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {useCase.description}
                  </p>
                  <div className="space-y-2">
                    {useCase.examples.map((example, idx) => (
                      <div key={idx} className="text-xs text-slate-500 flex items-center gap-2">
                        <div className="w-1 h-1 bg-indigo-500 rounded-full"></div>
                        {example}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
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
                  Ready to Start Creating?
                </h2>
                <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                  Join thousands of creators and see how easy it is to transform your ideas into stunning visuals
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link href="/register">
                    <Button className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-8 h-14 text-lg font-semibold shadow-lg shadow-indigo-600/30">
                      Get Started Free
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Button>
                  </Link>
                  <Link href="/features">
                    <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 h-14 text-lg">
                      Explore Features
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
