"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function CreateVideoPage() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('3');
  const [fps, setFps] = useState('24');
  const [style, setStyle] = useState('cinematic');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [isGenerating, setIsGenerating] = useState(false);

  const styles = [
    { id: 'cinematic', name: 'Cinematic', icon: '🎬' },
    { id: 'animated', name: 'Animated', icon: '🎨' },
    { id: 'timelapse', name: 'Timelapse', icon: '⏱️' },
    { id: 'slowmo', name: 'Slow Motion', icon: '🎞️' },
  ];

  const durations = [
    { value: '3', label: '3 seconds', credits: 5 },
    { value: '5', label: '5 seconds', credits: 8 },
    { value: '10', label: '10 seconds', credits: 15 },
    { value: '15', label: '15 seconds', credits: 22 },
  ];

  const aspectRatios = [
    { value: '16:9', label: 'Landscape (16:9)', width: 1920, height: 1080 },
    { value: '9:16', label: 'Portrait (9:16)', width: 1080, height: 1920 },
    { value: '1:1', label: 'Square (1:1)', width: 1080, height: 1080 },
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
    }, 5000);
  };

  const selectedDuration = durations.find(d => d.value === duration);
  const creditCost = selectedDuration?.credits || 5;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Create Video</h1>
          <p className="text-slate-400">Bring your vision to life with AI-generated videos</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Input Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Prompt Input */}
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <Label htmlFor="prompt" className="text-white font-medium mb-2 block">
                  Describe Your Video
                </Label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A drone shot flying through a misty forest at dawn..."
                  className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent resize-none"
                />
                <p className="text-sm text-slate-500 mt-2">
                  {prompt.length} / 1000 characters
                </p>
              </div>
            </div>

            {/* Style Selection */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Video Style</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`p-4 rounded-xl border transition-all ${
                      style === s.id
                        ? 'bg-purple-600/20 border-purple-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div className="text-sm font-medium">{s.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Duration</Label>
              <div className="grid grid-cols-2 gap-3">
                {durations.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setDuration(d.value)}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      duration === d.value
                        ? 'bg-purple-600/20 border-purple-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="font-medium mb-1">{d.label}</div>
                    <div className="text-sm text-slate-500">{d.credits} credits</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Aspect Ratio</Label>
              <div className="grid grid-cols-3 gap-3">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio.value}
                    onClick={() => setAspectRatio(ratio.value)}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      aspectRatio === ratio.value
                        ? 'bg-purple-600/20 border-purple-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="font-medium mb-1 text-sm">{ratio.label}</div>
                    <div className="text-xs text-slate-500">
                      {ratio.width} × {ratio.height}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <Label className="text-white font-medium mb-4 block">Advanced Settings</Label>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fps" className="text-slate-300 text-sm mb-2 block">
                    Frame Rate (FPS)
                  </Label>
                  <select
                    id="fps"
                    value={fps}
                    onChange={(e) => setFps(e.target.value)}
                    className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  >
                    <option value="24">24 FPS (Cinematic)</option>
                    <option value="30">30 FPS (Standard)</option>
                    <option value="60">60 FPS (Smooth)</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="motion" className="text-slate-300 text-sm mb-2 block">
                    Motion Intensity
                  </Label>
                  <input
                    id="motion"
                    type="range"
                    min="1"
                    max="10"
                    defaultValue="5"
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Subtle</span>
                    <span>Dynamic</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Preview & Generate */}
          <div className="space-y-6">
            {/* Preview Area */}
            <div className="group sticky top-6">
              <div className="absolute inset-0 bg-linear-to-br from-pink-600/20 to-orange-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <Label className="text-white font-medium mb-4 block">Preview</Label>
                
                <div className="aspect-video bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-6 overflow-hidden">
                  {isGenerating ? (
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent mx-auto mb-4"></div>
                      <p className="text-slate-400">Generating video...</p>
                      <p className="text-xs text-slate-500 mt-2">This may take 30-60 seconds</p>
                    </div>
                  ) : (
                    <div className="text-center p-8">
                      <svg className="w-16 h-16 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <p className="text-slate-400">Your video will appear here</p>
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
                    <span className="text-slate-400">Duration:</span>
                    <span className="text-white">{duration}s</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Aspect Ratio:</span>
                    <span className="text-white">{aspectRatio}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Frame Rate:</span>
                    <span className="text-white">{fps} FPS</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                    <span className="text-slate-400">Credit Cost:</span>
                    <span className="text-purple-400 font-semibold">{creditCost} credits</span>
                  </div>
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={!prompt || isGenerating}
                  className="w-full h-11 bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Generate Video
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-slate-500 mt-3">
                  Video generation takes 30-60 seconds
                </p>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-medium mb-3 flex items-center">
                <svg className="w-5 h-5 mr-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Tips for Better Videos
              </h3>
              <ul className="text-sm text-slate-400 space-y-2">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>Describe camera movements (pan, zoom, orbit)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>Specify lighting conditions and atmosphere</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>Keep prompts concise but descriptive</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
