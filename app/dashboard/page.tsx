"use client";

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import GenerationCard from '@/components/dashboard/GenerationCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  // Mock data - replace with real data later
  const stats = [
    {
      title: 'Total Generations',
      value: '1,234',
      change: { value: 12, trend: 'up' as const },
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      iconColor: 'indigo',
    },
    {
      title: 'Credits Remaining',
      value: '250',
      change: { value: 5, trend: 'down' as const },
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconColor: 'purple',
    },
    {
      title: 'Storage Used',
      value: '2.4 GB',
      change: { value: 8, trend: 'up' as const },
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      iconColor: 'emerald',
    },
    {
      title: 'API Calls',
      value: '8,543',
      change: { value: 23, trend: 'up' as const },
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      iconColor: 'cyan',
    },
  ];

  const recentGenerations = [
    {
      id: '1',
      type: 'image' as const,
      thumbnail: 'https://picsum.photos/seed/gen1/400/400',
      prompt: 'A futuristic cityscape at sunset with flying cars',
      createdAt: new Date('2024-01-09'),
      status: 'completed' as const,
    },
    {
      id: '2',
      type: 'video' as const,
      thumbnail: 'https://picsum.photos/seed/gen2/400/400',
      prompt: 'Ocean waves crashing on a rocky shore in slow motion',
      createdAt: new Date('2024-01-09'),
      status: 'completed' as const,
    },
    {
      id: '3',
      type: 'image' as const,
      thumbnail: 'https://picsum.photos/seed/gen3/400/400',
      prompt: 'Abstract digital art with geometric patterns',
      createdAt: new Date('2024-01-08'),
      status: 'completed' as const,
    },
    {
      id: '4',
      type: 'image' as const,
      thumbnail: '',
      prompt: 'Mountain landscape with aurora borealis',
      createdAt: new Date('2024-01-08'),
      status: 'processing' as const,
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-slate-400">
            Here&apos;s what&apos;s happening with your AI creations today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <div className="relative group">
          <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl blur-xl"></div>
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/dashboard/create/image" className="group/card">
                <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-indigo-500/50 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-400 mb-4 group-hover/card:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Create Image</h3>
                  <p className="text-sm text-slate-400">Generate stunning AI images from text</p>
                </div>
              </Link>

              <Link href="/dashboard/create/video" className="group/card">
                <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/50 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-400 mb-4 group-hover/card:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Create Video</h3>
                  <p className="text-sm text-slate-400">Generate AI-powered video content</p>
                </div>
              </Link>

              <Link href="/dashboard/library" className="group/card">
                <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-emerald-500/50 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover/card:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">My Library</h3>
                  <p className="text-sm text-slate-400">Browse your created content</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Generations */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Recent Creations</h2>
            <Link href="/dashboard/library">
              <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                View All
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentGenerations.map((generation) => (
              <GenerationCard
                key={generation.id}
                {...generation}
                onView={() => console.log('View', generation.id)}
                onDownload={() => console.log('Download', generation.id)}
                onDelete={() => console.log('Delete', generation.id)}
              />
            ))}
          </div>
        </div>

        {/* Usage Chart Placeholder */}
        <div className="relative group">
          <div className="absolute inset-0 bg-linear-to-br from-cyan-600/10 to-blue-600/10 rounded-2xl blur-xl"></div>
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Usage This Month</h2>
            <div className="h-64 flex items-center justify-center text-slate-500">
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto mb-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p>Chart Component Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
