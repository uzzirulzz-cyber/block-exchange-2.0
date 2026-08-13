'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-store';
import { formatPrice } from '@/lib/market-data';
import {
  ShieldCheck,
  Users,
  TrendingUp,
  Wallet,
  Search,
  Ban,
  CheckCircle2,
  Snowflake,
  ArrowUpRight,
  ArrowDownRight,
  Crown,
  Activity,
  DollarSign,
  UserCheck,
} from 'lucide-react';
import { toast } from 'sonner';

export function AdminView() {
  const { user, usersList, tradesList, transactionsList, updateUserBalance, freezeUser, navigate } = useAuth();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'overview' | 'users' | 'trades' | 'transactions'>('overview');

  if (!user || user.role !== 'SUPER_ADMIN') {
    return (
      <div className="bx-fade-in max-w-md mx-auto px-4 py-20 text-center">
        <div className="p-10 rounded-3xl bx-glass border border-rose-500/30 space-y-3">
          <ShieldCheck className="w-12 h-12 text-rose-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">Access Denied</h3>
          <p className="text-xs text-gray-400">Super Admin privileges required to access this panel.</p>
          <button onClick={() => navigate('admin-login')} className="px-6 py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient">
            Go to Staff Login
          </button>
        </div>
      </div>
    );
  }

  const customers = usersList.filter((u) => u.role === 'CUSTOMER');
  const subAgents = usersList.filter((u) => u.role === 'SUB_AGENT');
  const totalVolume = tradesList.reduce((s, t) => s + t.amount, 0);
  const totalDeposits = transactionsList.filter((t) => t.type === 'DEPOSIT').reduce((s, t) => s + t.amount, 0);

  const filteredUsers = usersList.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.uid.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdjustBalance = (userId: string, currentBal: number) => {
    const input = prompt(`Adjust balance for user. Current: $${currentBal.toFixed(2)}. Enter new balance:`);
    if (input === null) return;
    const newBal = parseFloat(input);
    if (isNaN(newBal) || newBal < 0) {
      toast.error('Invalid amount.');
      return;
    }
    updateUserBalance(userId, newBal);
    toast.success('User balance updated successfully.');
  };

  const stats = [
    { label: 'Total Users', value: usersList.length, icon: <Users className="w-6 h-6 text-[#00d2ff]" />, color: 'border-[#00d2ff]/30' },
    { label: 'Customers', value: customers.length, icon: <UserCheck className="w-6 h-6 text-emerald-400" />, color: 'border-emerald-500/30' },
    { label: 'Sub-Agents', value: subAgents.length, icon: <Users className="w-6 h-6 text-purple-400" />, color: 'border-purple-500/30' },
    { label: 'Total Trades', value: tradesList.length, icon: <Activity className="w-6 h-6 text-amber-400" />, color: 'border-amber-500/30' },
    { label: 'Trade Volume', value: `$${totalVolume.toFixed(0)}`, icon: <TrendingUp className="w-6 h-6 text-rose-400" />, color: 'border-rose-500/30' },
    { label: 'Total Deposits', value: `$${totalDeposits.toFixed(0)}`, icon: <DollarSign className="w-6 h-6 text-emerald-400" />, color: 'border-emerald-500/30' },
  ];

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="border-b border-white/10 pb-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Crown className="w-6 h-6 text-amber-400" />
            Super Admin Panel
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage users, monitor trades, and oversee platform operations.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30">
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-amber-300">{user.name}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 bx-scroll">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'users', label: 'User Management' },
          { id: 'trades', label: 'All Trades' },
          { id: 'transactions', label: 'Transactions' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              tab === t.id ? 'bx-blue-gradient text-white shadow-md' : 'bx-glass-soft text-gray-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Trades */}
          <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white">Recent Platform Trades</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto bx-scroll">
              {tradesList.slice(0, 8).map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div>
                    <p className="text-xs font-bold text-white">{t.userName} • {t.symbol} {t.direction}</p>
                    <p className="text-[10px] text-gray-400">{new Date(t.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-bold font-mono ${t.profit && t.profit > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.profit !== undefined ? `${t.profit >= 0 ? '+' : ''}$${t.profit.toFixed(2)}` : 'ACTIVE'}
                    </p>
                    <span className={`text-[10px] ${t.result === 'WIN' ? 'text-emerald-400' : t.result === 'LOSE' ? 'text-rose-400' : 'text-amber-400'}`}>{t.result || t.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white">Recent Transactions</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto bx-scroll">
              {transactionsList.slice(0, 8).map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div>
                    <p className="text-xs font-bold text-white">{tx.userName} • {tx.type.replace('_', ' ')}</p>
                    <p className="text-[10px] text-gray-400">{tx.method} • {new Date(tx.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold font-mono text-white">${tx.amount.toFixed(2)}</p>
                    <span className={`text-[10px] ${tx.status === 'APPROVED' ? 'text-emerald-400' : 'text-amber-400'}`}>{tx.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {tab === 'users' && (
        <div className="space-y-4">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users by name, email, or UID..."
              className="bx-input w-full rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500"
            />
          </div>

          <div className="rounded-3xl bx-glass border border-white/10 overflow-hidden">
            <div className="overflow-x-auto bx-scroll">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-semibold bg-white/5">
                    <th className="p-4">User</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Balance</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">KYC</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-white/5">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bx-blue-gradient flex items-center justify-center text-xs font-bold text-white">
                            {u.name[0]?.toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-white">{u.name}</p>
                            <p className="text-[10px] text-gray-400">{u.email}</p>
                            <p className="text-[10px] text-[#00d2ff] font-mono">{u.uid}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.role === 'SUPER_ADMIN' ? 'bg-amber-500/20 text-amber-400' : u.role === 'SUB_AGENT' ? 'bg-purple-500/20 text-purple-400' : 'bg-[#007bff]/20 text-[#00d2ff]'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 text-white font-mono font-bold">${u.balance.toFixed(2)}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>{u.status}</span>
                      </td>
                      <td className="p-4">
                        <span className={`text-[10px] ${u.kycStatus === 'VERIFIED' ? 'text-emerald-400' : 'text-amber-400'}`}>{u.kycStatus}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-1.5">
                          {u.role === 'CUSTOMER' && (
                            <>
                              <button
                                onClick={() => handleAdjustBalance(u.id, u.balance)}
                                className="px-2 py-1 rounded-lg bg-[#007bff]/20 text-[#00d2ff] text-[10px] font-bold hover:bg-[#007bff]/30"
                                title="Adjust balance"
                              >
                                <Wallet className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => { freezeUser(u.id); toast.success(`${u.name} ${u.status === 'FROZEN' ? 'unfrozen' : 'frozen'}.`); }}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold ${u.status === 'FROZEN' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}
                                title={u.status === 'FROZEN' ? 'Unfreeze' : 'Freeze'}
                              >
                                {u.status === 'FROZEN' ? <CheckCircle2 className="w-3 h-3" /> : <Snowflake className="w-3 h-3" />}
                              </button>
                            </>
                          )}
                          {u.role === 'SUPER_ADMIN' && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Trades Tab */}
      {tab === 'trades' && (
        <div className="rounded-3xl bx-glass border border-white/10 overflow-hidden">
          <div className="overflow-x-auto bx-scroll">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-semibold bg-white/5">
                  <th className="p-4">Trade ID</th>
                  <th className="p-4">User</th>
                  <th className="p-4">Symbol</th>
                  <th className="p-4">Dir</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Result</th>
                  <th className="p-4">Profit</th>
                  <th className="p-4">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {tradesList.map((t) => (
                  <tr key={t.id} className="hover:bg-white/5">
                    <td className="p-4 text-gray-400 text-[10px]">{t.id}</td>
                    <td className="p-4 text-white">{t.userName}</td>
                    <td className="p-4 font-bold text-white">{t.symbol}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.direction === 'UP' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>{t.direction}</span>
                    </td>
                    <td className="p-4 text-white">${t.amount}</td>
                    <td className="p-4">
                      {t.result === 'WIN' ? <span className="text-emerald-400 font-bold">WIN</span> : t.result === 'LOSE' ? <span className="text-rose-400 font-bold">LOSE</span> : <span className="text-amber-400 font-bold">ACTIVE</span>}
                    </td>
                    <td className={`p-4 font-bold ${t.profit && t.profit > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.profit !== undefined ? `${t.profit >= 0 ? '+' : ''}$${t.profit.toFixed(2)}` : '-'}
                    </td>
                    <td className="p-4 text-gray-400 text-[10px]">{new Date(t.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {tab === 'transactions' && (
        <div className="rounded-3xl bx-glass border border-white/10 overflow-hidden">
          <div className="overflow-x-auto bx-scroll">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-semibold bg-white/5">
                  <th className="p-4">Tx ID</th>
                  <th className="p-4">User</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Method</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {transactionsList.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5">
                    <td className="p-4 text-gray-400 text-[10px]">{tx.id}</td>
                    <td className="p-4 text-white">{tx.userName}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                        {tx.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-4 text-gray-300">{tx.method || '-'}</td>
                    <td className="p-4 text-white font-bold">${tx.amount.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${tx.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400' : tx.status === 'PENDING' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'}`}>{tx.status}</span>
                    </td>
                    <td className="p-4 text-gray-400 text-[10px]">{new Date(tx.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
