"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', name: 'General', icon: '⚙️' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'billing', name: 'Billing', icon: '💳' },
    { id: 'security', name: 'Security', icon: '🔒' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
          <p className="text-slate-400">Manage your account preferences and configurations</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sticky top-6">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.id
                        ? 'bg-indigo-600/20 text-white border border-indigo-500/50'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="text-xl">{tab.icon}</span>
                    <span className="font-medium">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">General Settings</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <Label className="text-slate-300 mb-2">Language</Label>
                      <select className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600">
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                        <option>Japanese</option>
                      </select>
                    </div>

                    <div>
                      <Label className="text-slate-300 mb-2">Timezone</Label>
                      <select className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600">
                        <option>(UTC-08:00) Pacific Time</option>
                        <option>(UTC-05:00) Eastern Time</option>
                        <option>(UTC+00:00) London</option>
                        <option>(UTC+01:00) Paris</option>
                        <option>(UTC+09:00) Tokyo</option>
                      </select>
                    </div>

                    <div>
                      <Label className="text-slate-300 mb-4 block">Default Generation Quality</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <button className="p-4 bg-indigo-600/20 border border-indigo-500 rounded-xl text-white text-left">
                          <div className="font-medium mb-1">Standard</div>
                          <div className="text-sm text-slate-400">Faster, lower cost</div>
                        </button>
                        <button className="p-4 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:border-white/20 text-left">
                          <div className="font-medium mb-1">HD Quality</div>
                          <div className="text-sm text-slate-500">Higher quality, more credits</div>
                        </button>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
                        Save Changes
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Notification Preferences</h2>
                  
                  <div className="space-y-6">
                    {[
                      { title: 'Generation Complete', desc: 'Notify when AI generation is finished' },
                      { title: 'Credit Low Warning', desc: 'Alert when credits fall below 50' },
                      { title: 'New Features', desc: 'Updates about new platform features' },
                      { title: 'Weekly Summary', desc: 'Weekly report of your activity' },
                      { title: 'Marketing Emails', desc: 'Promotional offers and tips' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between py-4 border-b border-white/10 last:border-0">
                        <div>
                          <div className="text-white font-medium mb-1">{item.title}</div>
                          <div className="text-sm text-slate-400">{item.desc}</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked={index < 3} className="sr-only peer" />
                          <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-600 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                      </div>
                    ))}

                    <div className="pt-4">
                      <Button className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
                        Save Preferences
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Billing */}
            {activeTab === 'billing' && (
              <div className="space-y-6">
                {/* Current Plan */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-2">Current Plan</h2>
                        <div className="flex items-center space-x-3">
                          <span className="text-3xl font-bold text-indigo-400">Pro Plan</span>
                          <span className="px-3 py-1 bg-emerald-600/20 text-emerald-400 rounded-lg text-sm font-medium">
                            Active
                          </span>
                        </div>
                      </div>
                      <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                        Change Plan
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <div className="text-slate-400 text-sm mb-1">Monthly Price</div>
                        <div className="text-2xl font-bold text-white">$49/mo</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-sm mb-1">Next Billing Date</div>
                        <div className="text-lg font-semibold text-white">Feb 9, 2024</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-sm mb-1">Credits Included</div>
                        <div className="text-lg font-semibold text-white">500 / month</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-white mb-6">Payment Method</h3>
                  
                  <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-8 bg-linear-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                        VISA
                      </div>
                      <div>
                        <div className="text-white font-medium">•••• •••• •••• 4242</div>
                        <div className="text-sm text-slate-400">Expires 12/25</div>
                      </div>
                    </div>
                    <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                      Update
                    </Button>
                  </div>

                  <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                    + Add Payment Method
                  </Button>
                </div>

                {/* Billing History */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-white mb-6">Billing History</h3>
                  
                  <div className="space-y-3">
                    {[
                      { date: 'Jan 9, 2024', amount: '$49.00', status: 'Paid' },
                      { date: 'Dec 9, 2023', amount: '$49.00', status: 'Paid' },
                      { date: 'Nov 9, 2023', amount: '$49.00', status: 'Paid' },
                    ].map((invoice, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                        <div className="flex items-center space-x-6">
                          <div className="text-white font-medium">{invoice.date}</div>
                          <div className="text-slate-400">{invoice.amount}</div>
                          <span className="px-2 py-1 bg-emerald-600/20 text-emerald-400 rounded text-xs font-medium">
                            {invoice.status}
                          </span>
                        </div>
                        <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 h-9 px-4 text-sm">
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                {/* Change Password */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Change Password</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="current" className="text-slate-300 mb-2">Current Password</Label>
                      <Input
                        id="current"
                        type="password"
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="new" className="text-slate-300 mb-2">New Password</Label>
                      <Input
                        id="new"
                        type="password"
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirm" className="text-slate-300 mb-2">Confirm New Password</Label>
                      <Input
                        id="confirm"
                        type="password"
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                    <Button className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
                      Update Password
                    </Button>
                  </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Two-Factor Authentication</h3>
                      <p className="text-slate-400">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-red-600/20 text-red-400 rounded-lg text-sm font-medium">
                      Disabled
                    </span>
                  </div>
                  <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                    Enable 2FA
                  </Button>
                </div>

                {/* Active Sessions */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-white mb-6">Active Sessions</h3>
                  
                  <div className="space-y-3">
                    {[
                      { device: 'Windows PC', location: 'San Francisco, US', time: 'Current session' },
                      { device: 'iPhone 13', location: 'San Francisco, US', time: '2 hours ago' },
                    ].map((session, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                        <div>
                          <div className="text-white font-medium mb-1">{session.device}</div>
                          <div className="text-sm text-slate-400">
                            {session.location} • {session.time}
                          </div>
                        </div>
                        {index > 0 && (
                          <Button className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/50 h-9 px-4 text-sm">
                            Revoke
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
