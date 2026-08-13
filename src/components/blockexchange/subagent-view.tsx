'use client';

import React from 'react';
import { useAuth, SEEDED_SUB_AGENTS } from '@/lib/auth-store';
import { formatPrice } from '@/lib/market-data';
import {
  Users,
  Wallet,
  TrendingUp,
  Copy,
  Check,
  Award,
  UserCheck,
  DollarSign,
  Gift,
  Share2,
} from 'lucide-react';
import { toast } from 'sonner';

export function SubAgentView() {
  const { user, usersList, tradesList, transactionsList, navigate } = useAuth();
  const [copied, setCopied] = React.useState<string | null>(null);

  if (!user || user.role !== 'SUB_AGENT') {
    return (
      <div className="bx-fade-in max-w-md mx-auto px-4 py-20 text-center">
        <div className="p-10 rounded-3xl bx-glass border border-rose-500/30 space-y-3">
          <Users className="w-12 h-12 text-rose-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">Access Denied</h3>
          <p className="text-xs text-gray-400">Sub-Agent privileges required to access this portal.</p>
          <button onClick={() => navigate('admin-login')} className="px-6 py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient">
            Go to Staff Login
          </button>
        </div>
      </div>
    );
  }

  // Customers linked to this sub-agent
  const myCustomers = usersList.filter((u) => u.linkedSubAgentId === user.invitationCode || u.linkedSubAgentId === user.id);
  const myCustomerIds = myCustomers.map((c) => c.id);
  const myTrades = tradesList.filter((t) => myCustomerIds.includes(t.userId));
  const myTx = transactionsList.filter((t) => myCustomerIds.includes(t.userId));
  const myVolume = myTrades.reduce((s, t) => s + t.amount, 0);
  const myDeposits = myTx.filter((t) => t.type === 'DEPOSIT').reduce((s, t) => s + t.amount, 0);

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 1500);
    toast.success(`Invitation code ${code} copied!`);
  };

  const stats = [
    { label: 'My Customers', value: myCustomers.length, icon: <Users className="w-6 h-6 text-[#00d2ff]" />, color: 'border-[#00d2ff]/30' },
    { label: 'Customer Trades', value: myTrades.length, icon: <TrendingUp className="w-6 h-6 text-emerald-400" />, color: 'border-emerald-500/30' },
    { label: 'Trade Volume', value: `$${myVolume.toFixed(0)}`, icon: <DollarSign className="w-6 h-6 text-amber-400" />, color: 'border-amber-500/30' },
    { label: 'Customer Deposits', value: `$${myDeposits.toFixed(0)}`, icon: <Wallet className="w-6 h-6 text-purple-400" />, color: 'border-purple-500/30' },
  ];

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="border-b border-white/10 pb-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-emerald-400" />
            Sub-Agent Portal
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage your referral network and track client trading activity.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30">
          <Award className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-emerald-300">{user.name}</span>
        </div>
      </div>

      {/* Invitation Code Banner */}
      <div className="p-6 rounded-3xl bx-blue-gradient-deep bx-glow relative overflow-hidden">
        <div className="absolute inset-0 bx-grid-bg opacity-20" />
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Gift className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-xs text-blue-100 uppercase tracking-wider">Your Invitation Code</p>
              <p className="text-2xl font-black text-white font-mono">{user.invitationCode}</p>
              <p className="text-[10px] text-blue-200">Share this code with clients to register under your network</p>
            </div>
          </div>
          <button
            onClick={() => copyCode(user.invitationCode || '')}
            className="px-5 py-3 rounded-xl bg-white text-[#050b18] text-xs font-bold hover:bg-blue-50 transition-all flex items-center gap-2"
          >
            {copied === user.invitationCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied === user.invitationCode ? 'Copied!' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <div key={idx} className={`p-4 rounded-2xl bx-glass border ${s.color} space-y-2`}>
            <div className="flex items-center justify-between">
              {s.icon}
            </div>
            <p className="text-xl font-extrabold text-white font-mono">{s.value}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* All Sub-Agent Codes Reference */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Share2 className="w-4 h-4 text-[#00d2ff]" />
          Available Sub-Agent Codes (Demo Network)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {SEEDED_SUB_AGENTS.map((sa) => (
            <div key={sa.code} className={`p-3 rounded-xl border flex items-center justify-between ${sa.code === user.invitationCode ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-white/5 border-white/10'}`}>
              <div>
                <p className="text-xs font-bold text-white font-mono">{sa.code}</p>
                <p className="text-[10px] text-gray-400">{sa.name}</p>
              </div>
              <button onClick={() => copyCode(sa.code)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10">
                {copied === sa.code ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* My Customers Table */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-emerald-400" />
          My Referred Customers
        </h3>
        {myCustomers.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white/5 border border-white/5">
            <Users className="w-10 h-10 text-gray-500 mx-auto mb-2" />
            <p className="text-xs text-gray-400">No customers referred yet. Share your invitation code to grow your network.</p>
          </div>
        ) : (
          <div className="overflow-x-auto bx-scroll">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-semibold">
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">UID</th>
                  <th className="pb-3">Balance</th>
                  <th className="pb-3">VIP</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {myCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bx-blue-gradient flex items-center justify-center text-[10px] font-bold text-white">
                          {c.name[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-white">{c.name}</p>
                          <p className="text-[10px] text-gray-400">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-[#00d2ff] font-mono">{c.uid}</td>
                    <td className="py-3 text-white font-mono font-bold">${c.balance.toFixed(2)}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400">VIP {c.vipLevel}</span>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${c.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>{c.status}</span>
                    </td>
                    <td className="py-3 text-gray-400 text-[10px]">{new Date(c.registeredAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
