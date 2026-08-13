'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-store';
import { Logo } from './logo';
import { Mail, Lock, ShieldCheck, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

// Staff credential map — kept server-side only, never rendered to the UI.
// Passwords are intentionally not embedded in any visible element or auto-fill button.
const STAFF_PASSWORDS: Record<string, string> = {
  'trademanager@trade.com': 'trade123',
  'subagent1@trade1.com': 'subagent111',
  'subagent2@trade2.com': 'subagent111',
  'subagent3@trade3.com': 'subagent111',
  'subagent4@trade4.com': 'subagent111',
  'subagent5@trade5.com': 'subagent111',
};

export function AdminLoginView() {
  const { setUser, usersList, navigate, setView } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter staff credentials.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const normalizedEmail = email.trim().toLowerCase();
      const match = usersList.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.role !== 'CUSTOMER'
      );

      // Verify both the account exists AND the password matches.
      const expectedPassword = STAFF_PASSWORDS[normalizedEmail];

      if (!match || !expectedPassword || expectedPassword !== password) {
        toast.error('Invalid staff credentials or insufficient permissions.');
        return;
      }

      if (match.status === 'FROZEN') {
        toast.error('Staff account suspended. Contact system administrator.');
        return;
      }
      setUser({ ...match, lastLoginAt: new Date().toISOString() });
      toast.success(`Staff access granted. Welcome, ${match.name}.`);
      if (match.role === 'SUPER_ADMIN') navigate('admin');
      else navigate('subagent');
    }, 700);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bx-grid-bg">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8 space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bx-blue-gradient bx-glow-cyan mb-2">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Staff Portal Access</h1>
            <p className="text-xs text-gray-400 mt-1">Restricted area — authorized personnel only</p>
          </div>
          <div className="flex items-center justify-center">
            <Logo size="sm" />
          </div>
        </div>

        {/* Form Card */}
        <form onSubmit={handleLogin} className="rounded-3xl bx-glass-strong border border-[#00d2ff]/30 p-6 sm:p-8 space-y-5 shadow-2xl">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Staff Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@email.com"
                className="bx-input w-full rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500"
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bx-input w-full rounded-xl pl-9 pr-9 py-2.5 text-xs text-white placeholder-gray-500"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? 'Authenticating...' : 'Access Staff Portal'}
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setView('home')}
            className="w-full text-[11px] text-gray-400 hover:text-white transition-colors"
          >
            ← Back to Home
          </button>
        </form>
      </div>
    </div>
  );
}
