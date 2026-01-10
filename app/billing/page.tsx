"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PricingCard, type PricingTier } from '@/components/PricingCard';

export default function BillingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const pricingTiers: PricingTier[] = [
    {
      name: "Free",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      price: {
        monthly: 0,
        annual: 0,
      },
      description: "Explore the possibilities without commitment",
      features: [
        { text: "100 AI-generated images monthly", included: true },
        { text: "Access to 3 foundation AI models", included: true },
        { text: "Standard HD output (720p)", included: true },
        { text: "Community forum access", included: true },
        { text: "Discrete watermark on exports", included: true },
      ],
      cta: "Start Creating Free",
    },
    {
      name: "Plus",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      price: {
        monthly: 29,
        annual: 290,
      },
      description: "Built for professionals who create at scale",
      features: [
        { text: "2,000 premium generations monthly", included: true },
        { text: "Full model library + latest releases", included: true },
        { text: "Ultra HD 4K resolution exports", included: true },
        { text: "Priority queue & 24/7 support", included: true },
        { text: "Watermark-free professional output", included: true },
        { text: "Full commercial usage rights", included: true },
        { text: "Advanced batch processing engine", included: true },
      ],
      cta: "Upgrade to Plus",
      popular: true,
    },
    {
      name: "Pro",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      price: {
        monthly: 99,
        annual: 990,
      },
      description: "Enterprise-grade power with white-glove service",
      features: [
        { text: "Unlimited generation capacity", included: true },
        { text: "Exclusive beta & experimental models", included: true },
        { text: "8K cinema-grade resolution", included: true },
        { text: "Dedicated support team & SLA", included: true },
        { text: "Full REST API with webhooks", included: true },
        { text: "Multi-user workspace collaboration", included: true },
        { text: "Custom model fine-tuning", included: true },
        { text: "Assigned success manager", included: true },
      ],
      cta: "Talk to Sales",
    },
  ];

  const calculatePrice = (tier: PricingTier) => {
    if (tier.price.monthly === 0) return 0;
    return isAnnual ? Math.floor(tier.price.annual / 12) : tier.price.monthly;
  };

  const calculateSavings = (tier: PricingTier) => {
    if (tier.price.monthly === 0) return 0;
    return Math.round(((tier.price.monthly * 12 - tier.price.annual) / (tier.price.monthly * 12)) * 100);
  };

  return (
    <div className="min-h-screen bg-[#050510] text-white selection:bg-indigo-500 selection:text-white">
      <Navbar />
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          {/* 3D Coin Icon */}
          <div className="inline-flex items-center justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-indigo-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative w-20 h-20 bg-linear-to-br from-purple-500 via-indigo-600 to-purple-700 rounded-full flex items-center justify-center shadow-2xl transform rotate-12 hover:rotate-0 transition-transform duration-500">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-linear-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
            Transparent Pricing for Every Creator
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
            From hobbyists to enterprise teams, {siteConfig.name} scales with your ambitions. Start free, upgrade when you&apos;re ready, cancel anytime—no questions asked.
          </p>

          {/* Feature Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-12 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Instant upgrades & downgrades</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>24/7 support on all paid plans</span>
            </div>
          </div>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-1.5 mt-4">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                !isAnnual 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/50' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                isAnnual 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/50' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual
              {isAnnual && (
                <span className="ml-2 px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                  Save up to 17%
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 mb-16">
          {pricingTiers.map((tier) => (
            <PricingCard
              key={tier.name}
              tier={tier}
              isAnnual={isAnnual}
              calculatePrice={calculatePrice}
              calculateSavings={calculateSavings}
            />
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: "Can I switch plans without friction?",
                a: "Absolutely. Upgrade or downgrade instantly—changes apply immediately with automatic prorated billing. No penalties, no waiting periods, no hassle."
              },
              {
                q: "What payment methods do you support?",
                a: "We accept all major credit cards (Visa, Mastercard, Amex, Discover), PayPal, Apple Pay, Google Pay, and ACH transfers for annual subscriptions."
              },
              {
                q: "What happens to unused generation credits?",
                a: "Annual subscribers enjoy credit rollover—unused generations carry forward each month. Monthly plans refresh at billing renewal, so we recommend annual if you have variable workloads."
              },
              {
                q: "Do you offer a trial period?",
                a: `Our Free tier is available indefinitely with zero commitment—no credit card, no expiration. It's the best way to experience ${siteConfig.name} risk-free before scaling up.`
              },
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-indigo-500/50 transition-colors">
                <summary className="font-semibold cursor-pointer flex items-center justify-between">
                  {faq.q}
                  <svg className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-slate-400 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="inline-block bg-linear-to-br from-white/[0.07] to-white/2 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
            <h3 className="text-3xl font-bold mb-4">Building something extraordinary?</h3>
            <p className="text-slate-400 mb-8 max-w-md">
              Enterprise teams with unique requirements deserve tailored solutions. Let&apos;s design a custom package with volume pricing, dedicated infrastructure, and hands-on onboarding.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/30">
              Schedule a Consultation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
