"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function CreateImagePage() {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [style, setStyle] = useState('realistic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [quality, setQuality] = useState('standard');
  const [isGenerating, setIsGenerating] = useState(false);

  const styles = [
    { id: 'realistic', name: 'Realistic', icon: '📷' },
    { id: 'artistic', name: 'Artistic', icon: '🎨' },
    { id: 'anime', name: 'Anime', icon: '🎭' },
    { id: '3d', name: '3D Render', icon: '🎬' },
    { id: 'sketch', name: 'Sketch', icon: '✏️' },
    { id: 'fantasy', name: 'Fantasy', icon: '🔮' },
  ];

  const aspectRatios = [
    { value: '1:1', label: 'Square (1:1)', width: 1024, height: 1024 },
    { value: '16:9', label: 'Landscape (16:9)', width: 1920, height: 1080 },
    { value: '9:16', label: 'Portrait (9:16)', width: 1080, height: 1920 },
    { value: '4:3', label: 'Standard (4:3)', width: 1600, height: 1200 },
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
    }, 3000);
  };

  const creditCost = quality === 'hd' ? 2 : 1;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Create Image</h1>
          <p className="text-slate-400">Transform your ideas into stunning visuals with AI</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Input Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Prompt Input */}
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <Label htmlFor="prompt" className="text-white font-medium mb-2 block">
                  Describe Your Image
                </Label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A serene mountain landscape at sunset with a flowing river..."
                  className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent resize-none"
                />
                <p className="text-sm text-slate-500 mt-2">
                  {prompt.length} / 1000 characters
                </p>
              </div>
            </div>

            {/* Negative Prompt */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label htmlFor="negative" className="text-white font-medium mb-2 block">
                Negative Prompt (Optional)
              </Label>
              <Input
                id="negative"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                placeholder="blurry, low quality, distorted..."
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
              <p className="text-sm text-slate-500 mt-2">
                Describe what you don&apos;t want in the image
              </p>
            </div>

            {/* Style Selection */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Style</Label>
              <div className="grid grid-cols-3 gap-3">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`p-4 rounded-xl border transition-all ${
                      style === s.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div className="text-sm font-medium">{s.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Aspect Ratio</Label>
              <div className="grid grid-cols-2 gap-3">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio.value}
                    onClick={() => setAspectRatio(ratio.value)}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      aspectRatio === ratio.value
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="font-medium mb-1">{ratio.label}</div>
                    <div className="text-sm text-slate-500">
                      {ratio.width} × {ratio.height}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quality */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Quality</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setQuality('standard')}
                  className={`p-4 rounded-xl border transition-all text-left ${
                    quality === 'standard'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                  }`}
                >
                  <div className="font-medium mb-1">Standard</div>
                  <div className="text-sm text-slate-500">1 credit per image</div>
                </button>
                <button
                  onClick={() => setQuality('hd')}
                  className={`p-4 rounded-xl border transition-all text-left ${
                    quality === 'hd'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                  }`}
                >
                  <div className="font-medium mb-1">HD Quality</div>
                  <div className="text-sm text-slate-500">2 credits per image</div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Preview & Generate */}
          <div className="space-y-6">
            {/* Preview Area */}
            <div className="group sticky top-6">
              <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <Label className="text-white font-medium mb-4 block">Preview</Label>
                
                <div className="aspect-square bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-6 overflow-hidden">
                  {isGenerating ? (
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent mx-auto mb-4"></div>
                      <p className="text-slate-400">Generating...</p>
                    </div>
                  ) : (
                    <div className="text-center p-8">
                      <svg className="w-16 h-16 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-slate-400">Your image will appear here</p>
                    </div>
                  )}
                </div>

                {/* Generation Settings Summary */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Style:</span>
                    <span className="text-white capitalize">{style}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Aspect Ratio:</span>
                    <span className="text-white">{aspectRatio}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Quality:</span>
                    <span className="text-white capitalize">{quality}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                    <span className="text-slate-400">Credit Cost:</span>
                    <span className="text-indigo-400 font-semibold">{creditCost} credits</span>
                  </div>
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={!prompt || isGenerating}
                  className="w-full h-11 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Generate Image
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-slate-500 mt-3">
                  Generation typically takes 5-10 seconds
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
