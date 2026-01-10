"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import GenerationCard from '@/components/dashboard/GenerationCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'processing' | 'failed'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name'>('newest');

  // Mock data - replace with real data later
  const allGenerations = [
    {
      id: '1',
      type: 'image' as const,
      thumbnail: 'https://picsum.photos/seed/lib1/400/400',
      prompt: 'A futuristic cityscape at sunset with flying cars',
      createdAt: new Date('2024-01-09'),
      status: 'completed' as const,
    },
    {
      id: '2',
      type: 'video' as const,
      thumbnail: 'https://picsum.photos/seed/lib2/400/400',
      prompt: 'Ocean waves crashing on a rocky shore in slow motion',
      createdAt: new Date('2024-01-09'),
      status: 'completed' as const,
    },
    {
      id: '3',
      type: 'image' as const,
      thumbnail: 'https://picsum.photos/seed/lib3/400/400',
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
    {
      id: '5',
      type: 'video' as const,
      thumbnail: 'https://picsum.photos/seed/lib5/400/400',
      prompt: 'Time-lapse of city streets at night',
      createdAt: new Date('2024-01-07'),
      status: 'completed' as const,
    },
    {
      id: '6',
      type: 'image' as const,
      thumbnail: 'https://picsum.photos/seed/lib6/400/400',
      prompt: 'Fantasy forest with glowing mushrooms',
      createdAt: new Date('2024-01-07'),
      status: 'completed' as const,
    },
    {
      id: '7',
      type: 'image' as const,
      thumbnail: '',
      prompt: 'Cyberpunk street market with neon signs',
      createdAt: new Date('2024-01-06'),
      status: 'failed' as const,
    },
    {
      id: '8',
      type: 'video' as const,
      thumbnail: 'https://picsum.photos/seed/lib8/400/400',
      prompt: 'Drone shot flying through canyon',
      createdAt: new Date('2024-01-06'),
      status: 'completed' as const,
    },
  ];

  // Filter and sort
  const filteredGenerations = allGenerations
    .filter(gen => {
      if (filterType !== 'all' && gen.type !== filterType) return false;
      if (filterStatus !== 'all' && gen.status !== filterStatus) return false;
      if (searchQuery && !gen.prompt.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt.getTime() - a.createdAt.getTime();
      if (sortBy === 'oldest') return a.createdAt.getTime() - b.createdAt.getTime();
      return a.prompt.localeCompare(b.prompt);
    });

  const stats = {
    total: allGenerations.length,
    images: allGenerations.filter(g => g.type === 'image').length,
    videos: allGenerations.filter(g => g.type === 'video').length,
    processing: allGenerations.filter(g => g.status === 'processing').length,
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">My Library</h1>
          <p className="text-slate-400">Browse and manage all your AI-generated content</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">{stats.total}</div>
            <div className="text-sm text-slate-400">Total Items</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold text-indigo-400">{stats.images}</div>
            <div className="text-sm text-slate-400">Images</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold text-purple-400">{stats.videos}</div>
            <div className="text-sm text-slate-400">Videos</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold text-cyan-400">{stats.processing}</div>
            <div className="text-sm text-slate-400">Processing</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <Input
                type="text"
                placeholder="Search by prompt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="all">All Types</option>
                <option value="image">Images Only</option>
                <option value="video">Videos Only</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          {/* Sort and View Options */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-400">Sort by:</span>
              <button
                onClick={() => setSortBy('newest')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  sortBy === 'newest'
                    ? 'bg-indigo-600/20 text-indigo-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Newest
              </button>
              <button
                onClick={() => setSortBy('oldest')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  sortBy === 'oldest'
                    ? 'bg-indigo-600/20 text-indigo-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Oldest
              </button>
              <button
                onClick={() => setSortBy('name')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  sortBy === 'name'
                    ? 'bg-indigo-600/20 text-indigo-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Name
              </button>
            </div>

            <div className="text-sm text-slate-400">
              {filteredGenerations.length} {filteredGenerations.length === 1 ? 'item' : 'items'}
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredGenerations.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold text-white mb-2">No items found</h3>
            <p className="text-slate-400 mb-6">
              {searchQuery || filterType !== 'all' || filterStatus !== 'all'
                ? 'Try adjusting your filters or search query'
                : 'Start creating to see your content here'}
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setFilterType('all');
                  setFilterStatus('all');
                }}
                className="bg-white/5 hover:bg-white/10 text-white border border-white/10"
              >
                Clear Filters
              </Button>
              <Button
                onClick={() => window.location.href = '/dashboard/create/image'}
                className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
              >
                Create New
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGenerations.map((generation) => (
              <GenerationCard
                key={generation.id}
                {...generation}
                onView={() => console.log('View', generation.id)}
                onDownload={() => console.log('Download', generation.id)}
                onDelete={() => console.log('Delete', generation.id)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
