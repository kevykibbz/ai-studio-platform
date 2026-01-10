"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface GenerationCardProps {
  id: string;
  type: 'image' | 'video';
  thumbnail: string;
  prompt: string;
  createdAt: Date;
  status: 'completed' | 'processing' | 'failed';
  onView?: () => void;
  onDownload?: () => void;
  onDelete?: () => void;
}

const GenerationCard: React.FC<GenerationCardProps> = ({
  type,
  thumbnail,
  prompt,
  createdAt,
  status,
  onView,
  onDownload,
  onDelete,
}) => {
  const statusColors = {
    completed: 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30',
    processing: 'bg-yellow-600/20 text-yellow-400 border-yellow-500/30',
    failed: 'bg-red-600/20 text-red-400 border-red-500/30',
  };

  return (
    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all">
      {/* Thumbnail */}
      <div className="relative aspect-square overflow-hidden bg-slate-900">
        {status === 'completed' ? (
          <Image
            src={thumbnail}
            alt={prompt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            {status === 'processing' ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-slate-400">Processing...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-red-400">Failed</span>
              </div>
            )}
          </div>
        )}
        
        {/* Type Badge */}
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-xs font-medium text-white border border-white/10">
            {type === 'image' ? '🖼️ Image' : '🎬 Video'}
          </span>
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 backdrop-blur-sm rounded-lg text-xs font-medium border ${statusColors[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>

        {/* Hover Overlay */}
        {status === 'completed' && (
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button
              onClick={onView}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm"
              size="sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </Button>
            <Button
              onClick={onDownload}
              className="bg-indigo-600/80 hover:bg-indigo-600 text-white backdrop-blur-sm"
              size="sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-sm text-slate-300 line-clamp-2 mb-2">{prompt}</p>
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{new Date(createdAt).toLocaleDateString()}</span>
          {status === 'completed' && onDelete && (
            <button
              onClick={onDelete}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenerationCard;
