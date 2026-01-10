"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle password reset logic here
    console.log('Password reset for:', email);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-linear-to-br from-indigo-900 via-indigo-800 to-purple-900">
        <Image
          src="/images/majed-swan-_PvpgpQpHqs-unsplash.jpg"
          alt="Creative Workspace"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <h1 className="text-4xl font-bold mb-4">Need help accessing your account?</h1>
          <p className="text-lg text-slate-200 max-w-md">
            Don&apos;t worry! We&apos;ll send you a secure link to reset your password and get you back to creating amazing AI art.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center bg-[#050510] p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center border border-indigo-400">
              <div className="w-4 h-4 rounded-full border-2 border-white/80"></div>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">{siteConfig.shortName} <span className="text-indigo-400">{siteConfig.tagline}</span></span>
          </Link>

          {!isSubmitted ? (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Reset your password</h2>
                <p className="text-slate-400">
                  Enter your email address and we&apos;ll send you instructions to reset your password.
                </p>
              </div>

              {/* Reset Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="you@example.com"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
                >
                  Send reset instructions
                </button>
              </form>

              <div className="mt-6 text-center">
                <Link href="/login" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to sign in
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Check your email</h2>
                <p className="text-slate-400 mb-8">
                  We&apos;ve sent password reset instructions to <span className="text-white font-medium">{email}</span>
                </p>
                
                <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4 mb-6">
                  <p className="text-sm text-slate-300 mb-2">
                    Didn&apos;t receive the email? Check your spam folder or
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold"
                  >
                    Try another email address
                  </button>
                </div>

                <Link 
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to sign in
                </Link>
              </div>
            </>
          )}

          <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex gap-3">
              <div className="shrink-0">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Need additional help?</h4>
                <p className="text-xs text-slate-400 mb-2">
                  If you&apos;re having trouble resetting your password, contact our support team.
                </p>
                <Link href="/support" className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">
                  Contact support →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
