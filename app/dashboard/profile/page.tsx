"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    company: 'VisionForge Studio',
    role: 'Creative Director',
  });

  const handleSave = () => {
    setIsEditing(false);
    // Save to backend
  };

  // Mock user data
  const userStats = {
    memberSince: 'January 2024',
    plan: 'Pro Plan',
    totalGenerations: 1234,
    creditsUsed: 2750,
    storageUsed: 2.4,
    storageTotal: 100,
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Profile</h1>
          <p className="text-slate-400">Manage your account settings and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="relative group mb-8">
          <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-6">
                {/* Avatar */}
                <div className="relative group/avatar">
                  <div className="w-24 h-24 bg-linear-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-3xl font-bold text-white">
                    JD
                  </div>
                  <button className="absolute inset-0 bg-black/50 rounded-2xl opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>

                {/* Info */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{formData.name}</h2>
                  <p className="text-slate-400 mb-2">{formData.email}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="px-3 py-1 bg-indigo-600/20 text-indigo-400 rounded-lg font-medium">
                      {userStats.plan}
                    </span>
                    <span className="text-slate-500">
                      Member since {userStats.memberSince}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={isEditing 
                  ? "bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                  : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                }
              >
                {isEditing ? 'Save Changes' : 'Edit Profile'}
              </Button>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-6">Account Details</h3>
          
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="text-slate-300 mb-2">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  disabled={!isEditing}
                  className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-slate-300 mb-2">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={!isEditing}
                  className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="company" className="text-slate-300 mb-2">Company</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  disabled={!isEditing}
                  className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                />
              </div>

              <div>
                <Label htmlFor="role" className="text-slate-300 mb-2">Role</Label>
                <Input
                  id="role"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  disabled={!isEditing}
                  className="bg-white/5 border-white/10 text-white disabled:opacity-50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Usage Statistics */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-6">Usage Statistics</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="text-3xl font-bold text-indigo-400 mb-1">
                {userStats.totalGenerations.toLocaleString()}
              </div>
              <div className="text-sm text-slate-400">Total Generations</div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="text-3xl font-bold text-purple-400 mb-1">
                {userStats.creditsUsed.toLocaleString()}
              </div>
              <div className="text-sm text-slate-400">Credits Used</div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="text-3xl font-bold text-cyan-400 mb-1">
                {userStats.storageUsed} GB
              </div>
              <div className="text-sm text-slate-400">
                of {userStats.storageTotal} GB used
              </div>
            </div>
          </div>

          {/* Storage Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-slate-400">Storage Usage</span>
              <span className="text-white">
                {((userStats.storageUsed / userStats.storageTotal) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-indigo-600 to-purple-600 rounded-full transition-all"
                style={{ width: `${(userStats.storageUsed / userStats.storageTotal) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* API Access */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">API Access</h3>
          <p className="text-slate-400 mb-6">
            Use your API key to integrate VisionForge AI into your applications
          </p>

          <div className="space-y-4">
            <div>
              <Label className="text-slate-300 mb-2">API Key</Label>
              <div className="flex gap-3">
                <Input
                  type="password"
                  value="vf_sk_1234567890abcdefghijklmnop"
                  readOnly
                  className="bg-white/5 border-white/10 text-white font-mono"
                />
                <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                Regenerate Key
              </Button>
              <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                View Documentation
              </Button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-950/20 backdrop-blur-xl border border-red-900/30 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-red-400 mb-4">Danger Zone</h3>
          <p className="text-slate-400 mb-6">
            Permanently delete your account and all associated data
          </p>
          <Button className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/50">
            Delete Account
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
