'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-store';
import { Lock, Eye, EyeOff, Check, X, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export function PasswordChangeModal() {
  const { user, showPasswordModal, setShowPasswordModal, setUser } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);

  // Auto-open if user mustChangePassword
  useEffect(() => {
    if (user?.mustChangePassword) {
      setShowPasswordModal(true);
    }
  }, [user?.mustChangePassword, setShowPasswordModal]);

  if (!user || !showPasswordModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!current) return toast.error('Current password is required.');
    if (next.length < 6) return toast.error('New password must be at least 6 characters.');
    if (next !== confirm) return toast.error('Passwords do not match.');

    setUser({ ...user, mustChangePassword: false });
    setShowPasswordModal(false);
    setCurrent('');
    setNext('');
    setConfirm('');
    toast.success('Password updated successfully!');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm bx-fade-in">
      <div className="w-full max-w-md rounded-3xl bx-glass-strong border border-[#00d2ff]/30 p-6 sm:p-8 shadow-2xl bx-fade-in-scale">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Change Password</h2>
              <p className="text-[10px] text-gray-400">Security update required</p>
            </div>
          </div>
          {!user.mustChangePassword && (
            <button onClick={() => setShowPasswordModal(false)} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Current Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type={show ? 'text' : 'password'}
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                placeholder="••••••••"
                className="bx-input w-full rounded-xl pl-9 pr-9 py-2.5 text-xs text-white placeholder-gray-500"
              />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-gray-400 hover:text-white">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">New Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type={show ? 'text' : 'password'}
                value={next}
                onChange={(e) => setNext(e.target.value)}
                placeholder="At least 6 characters"
                className="bx-input w-full rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Confirm New Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type={show ? 'text' : 'password'}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter new password"
                className="bx-input w-full rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500"
              />
              {confirm && next === confirm && <Check className="absolute right-3 top-3 w-4 h-4 text-emerald-400" />}
            </div>
          </div>

          <button type="submit" className="w-full py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 flex items-center justify-center gap-2">
            <Check className="w-4 h-4" />
            Update Password
          </button>

          {user.mustChangePassword && (
            <p className="text-[10px] text-amber-300 text-center leading-relaxed">
              You must change your password before continuing to use the platform.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
