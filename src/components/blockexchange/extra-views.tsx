'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-store';
import { COINS, formatPrice } from '@/lib/market-data';
import {
  TrendingUp,
  Search,
  Star,
  PieChart,
  ArrowDownToLine,
  ArrowUpFromLine,
  History as HistoryIcon,
  User,
  Bell,
  Settings as SettingsIcon,
  Copy,
  Check,
  Shield,
  CreditCard,
  Building2,
  Wallet,
  ArrowRight,
  Bitcoin,
  Banknote,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Info,
  Trash2,
  LogIn,
} from 'lucide-react';
import { toast } from 'sonner';

/* ============ 1. MARKETS VIEW ============ */
export function MarketsView() {
  const { navigate, watchlist, toggleWatchlist } = useAuth();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Featured', 'Layer 1', 'DeFi', 'Popular'];

  const filtered = COINS.filter((coin) => {
    const matchSearch =
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'All' || coin.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#00d2ff]" />
            Crypto Markets
          </h1>
          <p className="text-xs text-gray-400 mt-1">Explore real-time prices, 24h market trends, and binary option trading pairs.</p>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search coin..."
            className="bx-input w-full rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 bx-scroll">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bx-blue-gradient text-white shadow-md'
                : 'bx-glass-soft text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Markets Table */}
      <div className="rounded-3xl bx-glass border border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto bx-scroll">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 font-semibold bg-white/5">
                <th className="p-4">Watch</th>
                <th className="p-4">Asset Name</th>
                <th className="p-4">Price</th>
                <th className="p-4">24h Change</th>
                <th className="p-4">24h High / Low</th>
                <th className="p-4">24h Volume</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {filtered.map((coin) => {
                const isWatch = watchlist.includes(coin.symbol);
                return (
                  <tr key={coin.symbol} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <button onClick={() => toggleWatchlist(coin.symbol)} className="text-gray-500 hover:text-amber-400">
                        <Star className={`w-4 h-4 ${isWatch ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                          style={{ backgroundColor: coin.color + '40', color: coin.color }}
                        >
                          {coin.symbol[0]}
                        </div>
                        <div>
                          <p className="font-bold text-white text-sm">{coin.name}</p>
                          <p className="text-[10px] text-gray-400">{coin.symbol}/USDT</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-white font-extrabold text-sm">{formatPrice(coin.basePrice)}</td>
                    <td className="p-4">
                      <span className={`font-bold ${coin.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {coin.change24h >= 0 ? '+' : ''}
                        {coin.change24h.toFixed(2)}%
                      </span>
                    </td>
                    <td className="p-4 text-gray-300">
                      {formatPrice(coin.high24h)} / {formatPrice(coin.low24h)}
                    </td>
                    <td className="p-4 text-gray-400">{coin.volume24h}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => navigate('trade')}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bx-blue-gradient hover:opacity-90"
                      >
                        Trade Now
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ============ 2. WATCHLIST VIEW ============ */
export function WatchlistView() {
  const { watchlist, toggleWatchlist, navigate } = useAuth();
  const savedCoins = COINS.filter((c) => watchlist.includes(c.symbol));

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
          My Watchlist
        </h1>
        <p className="text-xs text-gray-400 mt-1">Track your favorite digital assets in real-time.</p>
      </div>

      {savedCoins.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bx-glass border border-white/10 space-y-4">
          <Star className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-base font-bold text-white">Your Watchlist is Empty</h3>
          <p className="text-xs text-gray-400">Click the star icon next to any crypto asset on the Markets page to add it here.</p>
          <button onClick={() => navigate('markets')} className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bx-blue-gradient">
            Browse Crypto Markets
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedCoins.map((coin) => (
            <div key={coin.symbol} className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4 bx-card-lift">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                    style={{ backgroundColor: coin.color + '40', color: coin.color }}
                  >
                    {coin.symbol[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{coin.name}</h3>
                    <p className="text-xs text-gray-400 font-mono">{coin.symbol}/USDT</p>
                  </div>
                </div>
                <button onClick={() => toggleWatchlist(coin.symbol)}>
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </button>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-white font-mono">{formatPrice(coin.basePrice)}</p>
                <p className={`text-xs font-bold ${coin.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {coin.change24h >= 0 ? '+' : ''}
                  {coin.change24h.toFixed(2)}% 24h
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-white/5">
                  <p className="text-gray-400 text-[10px]">24h High</p>
                  <p className="text-white font-mono font-bold">{formatPrice(coin.high24h)}</p>
                </div>
                <div className="p-2 rounded-lg bg-white/5">
                  <p className="text-gray-400 text-[10px]">24h Low</p>
                  <p className="text-white font-mono font-bold">{formatPrice(coin.low24h)}</p>
                </div>
              </div>

              <button
                onClick={() => navigate('trade')}
                className="w-full py-2 rounded-xl text-xs font-bold text-white bx-blue-gradient hover:opacity-90 flex items-center justify-center gap-1.5"
              >
                Trade {coin.symbol}
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============ 3. ASSETS / WALLET VIEW ============ */
export function AssetsView() {
  const { user, navigate, transactionsList } = useAuth();

  if (!user) {
    return <GuestPrompt icon={<Wallet className="w-12 h-12 text-gray-500" />} title="Wallet Locked" message="Please log in to view your portfolio assets and balance." cta="Log In to View Wallet" />;
  }

  const userTx = transactionsList.filter((t) => t.userId === user.id).slice(0, 5);
  const totalValue = user.balance + user.frozenFunds;

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <PieChart className="w-6 h-6 text-cyan-400" />
          Portfolio Assets
        </h1>
        <p className="text-xs text-gray-400 mt-1">Your wallet balance, frozen funds, and recent transaction activity.</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bx-glass-strong border border-[#00d2ff]/30 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Total Balance</p>
            <Wallet className="w-5 h-5 text-[#00d2ff]" />
          </div>
          <p className="text-3xl font-extrabold text-white font-mono">${totalValue.toFixed(2)}</p>
          <p className="text-xs text-emerald-400">USDT Equivalent</p>
        </div>

        <div className="p-6 rounded-3xl bx-glass border border-emerald-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Available Balance</p>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-400 font-mono">${user.balance.toFixed(2)}</p>
          <p className="text-xs text-gray-400">Ready to trade</p>
        </div>

        <div className="p-6 rounded-3xl bx-glass border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Frozen Funds</p>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-amber-400 font-mono">${user.frozenFunds.toFixed(2)}</p>
          <p className="text-xs text-gray-400">In active trades</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button onClick={() => navigate('deposit')} className="p-4 rounded-2xl bx-glass border border-emerald-500/30 hover:bg-emerald-500/10 transition-all flex flex-col items-center gap-2">
          <ArrowDownToLine className="w-6 h-6 text-emerald-400" />
          <span className="text-xs font-bold text-white">Deposit</span>
        </button>
        <button onClick={() => navigate('withdraw')} className="p-4 rounded-2xl bx-glass border border-rose-500/30 hover:bg-rose-500/10 transition-all flex flex-col items-center gap-2">
          <ArrowUpFromLine className="w-6 h-6 text-rose-400" />
          <span className="text-xs font-bold text-white">Withdraw</span>
        </button>
        <button onClick={() => navigate('trade')} className="p-4 rounded-2xl bx-glass border border-[#007bff]/30 hover:bg-[#007bff]/10 transition-all flex flex-col items-center gap-2">
          <TrendingUp className="w-6 h-6 text-[#00d2ff]" />
          <span className="text-xs font-bold text-white">Trade</span>
        </button>
        <button onClick={() => navigate('history')} className="p-4 rounded-2xl bx-glass border border-white/10 hover:bg-white/5 transition-all flex flex-col items-center gap-2">
          <HistoryIcon className="w-6 h-6 text-gray-400" />
          <span className="text-xs font-bold text-white">History</span>
        </button>
      </div>

      {/* Recent Transactions */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Recent Transactions</h3>
        {userTx.length === 0 ? (
          <p className="text-xs text-gray-400">No transactions yet.</p>
        ) : (
          <div className="space-y-2">
            {userTx.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {tx.type === 'DEPOSIT' ? <ArrowDownToLine className="w-4 h-4" /> : tx.type === 'WITHDRAW' ? <ArrowUpFromLine className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{tx.type.replace('_', ' ')}</p>
                    <p className="text-[10px] text-gray-400">{new Date(tx.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold font-mono ${tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </p>
                  <span className={`text-[10px] px-2 py-0.5 rounded ${tx.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400' : tx.status === 'PENDING' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============ 4. DEPOSIT VIEW ============ */
export function DepositView() {
  const { user, depositFunds } = useAuth();
  const [amount, setAmount] = useState(100);
  const [method, setMethod] = useState('USDT-TRC20');
  const [copied, setCopied] = useState(false);

  const methods = [
    { id: 'USDT-TRC20', label: 'USDT (TRC20)', icon: <Bitcoin className="w-5 h-5 text-[#F7931A]" />, desc: 'Instant • 0 fee', addr: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbL3B' },
    { id: 'BTC', label: 'Bitcoin', icon: <Bitcoin className="w-5 h-5 text-[#F7931A]" />, desc: '~30 min • 0 fee', addr: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' },
    { id: 'ETH', label: 'Ethereum', icon: <Bitcoin className="w-5 h-5 text-[#627EEA]" />, desc: '~5 min • 0 fee', addr: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F' },
    { id: 'Bank Wire', label: 'Bank Wire', icon: <Building2 className="w-5 h-5 text-emerald-400" />, desc: '1-3 days • $25 fee', addr: 'Acct: 0123456789 • SWIFT: BKTRUS33' },
    { id: 'Credit Card', label: 'Credit Card', icon: <CreditCard className="w-5 h-5 text-purple-400" />, desc: 'Instant • 2.5% fee', addr: 'Visa / Mastercard / Amex' },
  ];

  const handleDeposit = () => {
    if (!user) return;
    if (amount <= 0) return toast.error('Enter a valid amount.');
    depositFunds(amount, method);
    toast.success(`Deposit of $${amount.toFixed(2)} via ${method} confirmed!`);
    setAmount(100);
  };

  const copyAddr = (addr: string) => {
    navigator.clipboard?.writeText(addr);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    toast.success('Address copied to clipboard.');
  };

  if (!user) {
    return <GuestPrompt icon={<ArrowDownToLine className="w-12 h-12 text-gray-500" />} title="Login Required" message="Please log in to deposit funds into your wallet." cta="Log In to Deposit" />;
  }

  return (
    <div className="bx-fade-in max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ArrowDownToLine className="w-6 h-6 text-emerald-400" />
          Deposit Funds
        </h1>
        <p className="text-xs text-gray-400 mt-1">Fund your wallet using crypto or fiat methods. All deposits are credited instantly after network confirmation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Method Selection */}
        <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white">Select Payment Method</h3>
          <div className="space-y-2">
            {methods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`w-full p-4 rounded-xl flex items-center justify-between transition-all border ${
                  method === m.id
                    ? 'bg-[#007bff]/15 border-[#00d2ff] bx-glow-cyan'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  {m.icon}
                  <div className="text-left">
                    <p className="text-xs font-bold text-white">{m.label}</p>
                    <p className="text-[10px] text-gray-400">{m.desc}</p>
                  </div>
                </div>
                {method === m.id && <Check className="w-4 h-4 text-[#00d2ff]" />}
              </button>
            ))}
          </div>
        </div>

        {/* Amount + Address */}
        <div className="p-6 rounded-3xl bx-glass-strong border border-[#00d2ff]/30 space-y-4">
          <h3 className="text-base font-bold text-white">Deposit Amount (USDT)</h3>
          <input
            type="number"
            min="10"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="bx-input w-full rounded-xl px-3 py-3 text-lg font-mono font-bold text-white"
          />
          <div className="grid grid-cols-4 gap-2">
            {[50, 100, 500, 1000].map((a) => (
              <button key={a} onClick={() => setAmount(a)} className="py-1.5 rounded-lg bg-white/5 hover:bg-[#007bff]/30 text-xs font-mono text-gray-300 border border-white/10">
                ${a}
              </button>
            ))}
          </div>

          {/* Address Display */}
          {methods.find((m) => m.id === method) && (
            <div className="p-3 rounded-xl bg-[#050b18]/80 border border-white/10 space-y-2">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{method} Address</p>
              <div className="flex items-center gap-2">
                <code className="text-[10px] text-[#00d2ff] font-mono break-all flex-1">{methods.find((m) => m.id === method)?.addr}</code>
                <button onClick={() => copyAddr(methods.find((m) => m.id === method)?.addr || '')} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                </button>
              </div>
            </div>
          )}

          <button onClick={handleDeposit} className="w-full py-3.5 rounded-xl text-sm font-bold text-white bx-green-gradient bx-glow-green hover:opacity-95 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Confirm Deposit of ${amount.toFixed(2)}
          </button>

          <div className="flex items-center gap-2 text-[10px] text-gray-400">
            <Shield className="w-3 h-3 text-emerald-400" />
            <span>Secured by 256-bit SSL encryption. Always verify the address before sending.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ 5. WITHDRAW VIEW ============ */
export function WithdrawView() {
  const { user, withdrawFunds } = useAuth();
  const [amount, setAmount] = useState(50);
  const [method, setMethod] = useState('USDT-TRC20');
  const [address, setAddress] = useState('');

  const methods = [
    { id: 'USDT-TRC20', label: 'USDT (TRC20)', fee: '0%' },
    { id: 'BTC', label: 'Bitcoin', fee: '0%' },
    { id: 'ETH', label: 'Ethereum', fee: '0%' },
    { id: 'Bank Wire', label: 'Bank Wire', fee: '$25' },
  ];

  const handleWithdraw = () => {
    if (!user) return;
    if (amount <= 0) return toast.error('Enter a valid amount.');
    if (amount > user.balance) return toast.error('Insufficient balance.');
    if (!address && method !== 'Bank Wire') return toast.error('Enter withdrawal address.');
    withdrawFunds(amount, method);
    toast.success(`Withdrawal request of $${amount.toFixed(2)} via ${method} submitted. Pending review.`);
    setAmount(50);
    setAddress('');
  };

  if (!user) {
    return <GuestPrompt icon={<ArrowUpFromLine className="w-12 h-12 text-gray-500" />} title="Login Required" message="Please log in to withdraw funds from your wallet." cta="Log In to Withdraw" />;
  }

  return (
    <div className="bx-fade-in max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ArrowUpFromLine className="w-6 h-6 text-rose-400" />
          Withdraw Funds
        </h1>
        <p className="text-xs text-gray-400 mt-1">Submit a withdrawal request. All requests are reviewed within 1-24 hours.</p>
      </div>

      {/* Balance Summary */}
      <div className="p-5 rounded-2xl bx-glass-strong border border-[#00d2ff]/30 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400">Available Balance</p>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono">${user.balance.toFixed(2)}</p>
        </div>
        <Wallet className="w-8 h-8 text-[#00d2ff]" />
      </div>

      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-5">
        {/* Method */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-2">Withdrawal Method</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {methods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`p-3 rounded-xl text-xs font-bold transition-all border ${
                  method === m.id ? 'bg-rose-500/15 border-rose-400 text-white' : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                {m.label}
                <span className="block text-[9px] text-gray-400 mt-0.5">Fee: {m.fee}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-2">Amount (USDT)</label>
          <input
            type="number"
            min="10"
            max={user.balance}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="bx-input w-full rounded-xl px-3 py-3 text-lg font-mono font-bold text-white"
          />
          <div className="grid grid-cols-4 gap-2 mt-2">
            {[25, 50, 100, 250].map((a) => (
              <button key={a} onClick={() => setAmount(a)} className="py-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-xs font-mono text-gray-300 border border-white/10">
                ${a}
              </button>
            ))}
          </div>
        </div>

        {/* Address */}
        {method !== 'Bank Wire' && (
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">{method} Withdrawal Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={`Enter your ${method} address...`}
              className="bx-input w-full rounded-xl px-3 py-2.5 text-xs text-white font-mono placeholder-gray-500"
            />
          </div>
        )}

        {method === 'Bank Wire' && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Bank wire withdrawals require verified bank account. Contact support for setup.
          </div>
        )}

        <button onClick={handleWithdraw} className="w-full py-3.5 rounded-xl text-sm font-bold text-white bx-red-gradient bx-glow-red hover:opacity-95 flex items-center justify-center gap-2">
          <ArrowUpFromLine className="w-4 h-4" />
          Submit Withdrawal Request
        </button>
      </div>
    </div>
  );
}

/* ============ 6. HISTORY VIEW ============ */
export function HistoryView() {
  const { user, tradesList, transactionsList } = useAuth();

  if (!user) {
    return <GuestPrompt icon={<HistoryIcon className="w-12 h-12 text-gray-500" />} title="Login Required" message="Please log in to view your trading and transaction history." cta="Log In to View History" />;
  }

  const userTrades = tradesList.filter((t) => t.userId === user.id);
  const userTx = transactionsList.filter((t) => t.userId === user.id);

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <HistoryIcon className="w-6 h-6 text-sky-400" />
          Transaction History
        </h1>
        <p className="text-xs text-gray-400 mt-1">Complete record of your trades and wallet transactions.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bx-glass border border-white/10">
          <p className="text-[10px] text-gray-400 uppercase">Total Trades</p>
          <p className="text-xl font-extrabold text-white font-mono">{userTrades.length}</p>
        </div>
        <div className="p-4 rounded-2xl bx-glass border border-emerald-500/30">
          <p className="text-[10px] text-gray-400 uppercase">Wins</p>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">{userTrades.filter((t) => t.result === 'WIN').length}</p>
        </div>
        <div className="p-4 rounded-2xl bx-glass border border-rose-500/30">
          <p className="text-[10px] text-gray-400 uppercase">Losses</p>
          <p className="text-xl font-extrabold text-rose-400 font-mono">{userTrades.filter((t) => t.result === 'LOSE').length}</p>
        </div>
        <div className="p-4 rounded-2xl bx-glass border border-[#00d2ff]/30">
          <p className="text-[10px] text-gray-400 uppercase">Net P&amp;L</p>
          <p className={`text-xl font-extrabold font-mono ${userTrades.reduce((s, t) => s + (t.profit || 0), 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            ${userTrades.reduce((s, t) => s + (t.profit || 0), 0).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Trades History */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Trade History</h3>
        {userTrades.length === 0 ? (
          <p className="text-xs text-gray-400">No trades recorded yet.</p>
        ) : (
          <div className="overflow-x-auto bx-scroll">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-semibold">
                  <th className="pb-3">ID</th>
                  <th className="pb-3">Symbol</th>
                  <th className="pb-3">Dir</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Entry</th>
                  <th className="pb-3">Exit</th>
                  <th className="pb-3">Result</th>
                  <th className="pb-3">Profit</th>
                  <th className="pb-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {userTrades.map((t) => (
                  <tr key={t.id} className="hover:bg-white/5">
                    <td className="py-3 text-gray-400 text-[10px]">{t.id}</td>
                    <td className="py-3 font-bold text-white">{t.symbol}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.direction === 'UP' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>{t.direction}</span>
                    </td>
                    <td className="py-3 text-white">${t.amount}</td>
                    <td className="py-3 text-gray-300">{formatPrice(t.entryPrice)}</td>
                    <td className="py-3 text-gray-300">{t.exitPrice ? formatPrice(t.exitPrice) : '-'}</td>
                    <td className="py-3">
                      {t.result === 'WIN' ? <span className="text-emerald-400 font-bold">WIN</span> : t.result === 'LOSE' ? <span className="text-rose-400 font-bold">LOSE</span> : <span className="text-amber-400 font-bold">ACTIVE</span>}
                    </td>
                    <td className={`py-3 font-bold ${t.profit && t.profit > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.profit !== undefined ? `${t.profit >= 0 ? '+' : ''}$${t.profit.toFixed(2)}` : '-'}
                    </td>
                    <td className="py-3 text-gray-400 text-[10px]">{new Date(t.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transactions History */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Wallet Transactions</h3>
        {userTx.length === 0 ? (
          <p className="text-xs text-gray-400">No transactions recorded yet.</p>
        ) : (
          <div className="space-y-2">
            {userTx.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? 'bg-emerald-500/20 text-emerald-400' : tx.type === 'WITHDRAW' || tx.type === 'TRADE_LOSS' ? 'bg-rose-500/20 text-rose-400' : 'bg-purple-500/20 text-purple-400'}`}>
                    {tx.type === 'DEPOSIT' ? <ArrowDownToLine className="w-4 h-4" /> : tx.type === 'WITHDRAW' ? <ArrowUpFromLine className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{tx.type.replace('_', ' ')}</p>
                    <p className="text-[10px] text-gray-400">{tx.method} • {new Date(tx.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold font-mono ${tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {tx.type === 'DEPOSIT' || tx.type === 'TRADE_PROFIT' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </p>
                  <span className={`text-[10px] px-2 py-0.5 rounded ${tx.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400' : tx.status === 'PENDING' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'}`}>{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============ 7. PROFILE VIEW ============ */
export function ProfileView() {
  const { user, navigate } = useAuth();

  if (!user) {
    return <GuestPrompt icon={<User className="w-12 h-12 text-gray-500" />} title="Login Required" message="Please log in to view your account profile." cta="Log In to View Profile" />;
  }

  const infoItems = [
    { label: 'User ID', value: user.uid, icon: <User className="w-4 h-4" /> },
    { label: 'Email', value: user.email, icon: <User className="w-4 h-4" /> },
    { label: 'Full Name', value: user.name, icon: <User className="w-4 h-4" /> },
    { label: 'Phone', value: user.phone || 'Not set', icon: <User className="w-4 h-4" /> },
    { label: 'Country', value: user.country || 'Not set', icon: <User className="w-4 h-4" /> },
    { label: 'Role', value: user.role, icon: <Shield className="w-4 h-4" /> },
    { label: 'VIP Level', value: `Level ${user.vipLevel}`, icon: <Shield className="w-4 h-4" /> },
    { label: 'KYC Status', value: user.kycStatus, icon: <Shield className="w-4 h-4" /> },
    { label: 'Account Status', value: user.status, icon: <Shield className="w-4 h-4" /> },
    { label: 'Registered', value: new Date(user.registeredAt).toLocaleDateString(), icon: <Clock className="w-4 h-4" /> },
  ];

  return (
    <div className="bx-fade-in max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <User className="w-6 h-6 text-indigo-400" />
          Account Profile
        </h1>
        <p className="text-xs text-gray-400 mt-1">Your personal account information and verification status.</p>
      </div>

      {/* Profile Header Card */}
      <div className="p-6 rounded-3xl bx-glass-strong border border-[#00d2ff]/30 flex flex-col md:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bx-blue-gradient bx-glow-cyan flex items-center justify-center text-3xl font-black text-white">
          {user.name[0]?.toUpperCase()}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-xl font-bold text-white">{user.name}</h2>
          <p className="text-xs text-gray-400">{user.email}</p>
          <div className="flex items-center justify-center md:justify-start gap-2 mt-2 flex-wrap">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#007bff]/20 text-[#00d2ff]">{user.role}</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${user.kycStatus === 'VERIFIED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>KYC: {user.kycStatus}</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${user.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>{user.status}</span>
          </div>
        </div>
        <button onClick={() => navigate('settings')} className="px-4 py-2 rounded-xl text-xs font-bold text-white bx-glass-soft border border-white/10 hover:border-[#00d2ff]/50">
          Edit Settings
        </button>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {infoItems.map((item, idx) => (
          <div key={idx} className="p-4 rounded-2xl bx-glass border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
              <p className="text-xs font-bold text-white font-mono break-all">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Linked Sub-Agent */}
      {user.linkedSubAgentId && (
        <div className="p-5 rounded-2xl bx-glass border border-emerald-500/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Linked Sub-Agent</p>
            <p className="text-sm font-bold text-white">{user.linkedSubAgentId}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============ 8. NOTIFICATIONS VIEW ============ */
export function NotificationsView() {
  const { user, notificationsList, markNotificationRead, markAllNotificationsRead } = useAuth();

  if (!user) {
    return <GuestPrompt icon={<Bell className="w-12 h-12 text-gray-500" />} title="Login Required" message="Please log in to view your notifications." cta="Log In to View Notifications" />;
  }

  const userNotifs = notificationsList.filter((n) => n.userId === user.id);
  const unreadCount = userNotifs.filter((n) => !n.read).length;

  const iconForType = (type: string) => {
    if (type === 'success') return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    if (type === 'warning') return <AlertCircle className="w-5 h-5 text-amber-400" />;
    if (type === 'error') return <XCircle className="w-5 h-5 text-rose-400" />;
    return <Info className="w-5 h-5 text-[#00d2ff]" />;
  };

  const bgForType = (type: string) => {
    if (type === 'success') return 'bg-emerald-500/15';
    if (type === 'warning') return 'bg-amber-500/15';
    if (type === 'error') return 'bg-rose-500/15';
    return 'bg-[#007bff]/15';
  };

  return (
    <div className="bx-fade-in max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-yellow-400" />
            Notifications
          </h1>
          <p className="text-xs text-gray-400 mt-1">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}.</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={() => markAllNotificationsRead(user.id)} className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#00d2ff] bg-[#007bff]/15 border border-[#007bff]/30 hover:bg-[#007bff]/25">
            Mark All Read
          </button>
        )}
      </div>

      {userNotifs.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bx-glass border border-white/10 space-y-3">
          <Bell className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-base font-bold text-white">No Notifications</h3>
          <p className="text-xs text-gray-400">You're all caught up. New notifications will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {userNotifs.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${n.read ? 'bx-glass-soft border-white/5' : 'bx-glass-strong border-[#00d2ff]/30'}`}
              onClick={() => markNotificationRead(n.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl ${bgForType(n.type)} flex items-center justify-center flex-shrink-0`}>
                  {iconForType(n.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{n.title}</h3>
                    {!n.read && <span className="w-2 h-2 bg-[#00d2ff] rounded-full bx-pulse-dot flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{n.body}</p>
                  <p className="text-[10px] text-gray-500 mt-2 font-mono">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============ 9. SETTINGS VIEW ============ */
export function SettingsView() {
  const { user, logout, currencyUnit, setCurrencyUnit, reset } = useAuth();
  const [confirmReset, setConfirmReset] = useState(false);

  if (!user) {
    return <GuestPrompt icon={<SettingsIcon className="w-12 h-12 text-gray-500" />} title="Login Required" message="Please log in to access your settings." cta="Log In to Settings" />;
  }

  return (
    <div className="bx-fade-in max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-gray-400" />
          Account Settings
        </h1>
        <p className="text-xs text-gray-400 mt-1">Manage your display preferences, security, and account.</p>
      </div>

      {/* Preferences */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Display Preferences</h3>
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
          <div>
            <p className="text-xs font-bold text-white">Display Currency</p>
            <p className="text-[10px] text-gray-400">Toggle between USDT and IDR</p>
          </div>
          <button onClick={() => setCurrencyUnit(currencyUnit === 'USDT' ? 'IDR' : 'USDT')} className="px-4 py-2 rounded-lg text-xs font-bold text-white bx-blue-gradient">
            {currencyUnit}
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Security</h3>
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-white">Two-Factor Authentication</p>
              <p className="text-[10px] text-gray-400">Add an extra layer of security</p>
            </div>
          </div>
          <span className="px-2 py-1 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400">Not Enabled</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#00d2ff]" />
            <div>
              <p className="text-xs font-bold text-white">Wallet Lock Status</p>
              <p className="text-[10px] text-gray-400">Prevent unauthorized withdrawals</p>
            </div>
          </div>
          <span className={`px-2 py-1 rounded text-[10px] font-bold ${user.walletLocked ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
            {user.walletLocked ? 'LOCKED' : 'UNLOCKED'}
          </span>
        </div>
      </div>

      {/* Account */}
      <div className="p-6 rounded-3xl bx-glass border border-rose-500/30 space-y-4">
        <h3 className="text-base font-bold text-white">Account Management</h3>
        <button onClick={logout} className="w-full p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold hover:bg-rose-500/20 flex items-center justify-center gap-2">
          Log Out of Account
        </button>
        {confirmReset ? (
          <div className="space-y-2">
            <p className="text-[10px] text-amber-300">This will reset all local data to demo defaults. Are you sure?</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { reset(); setConfirmReset(false); toast.success('Local data reset to defaults.'); }} className="p-2 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">Yes, Reset</button>
              <button onClick={() => setConfirmReset(false)} className="p-2 rounded-lg bg-white/5 text-gray-300 text-xs font-bold">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setConfirmReset(true)} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 text-xs font-bold hover:bg-white/10 flex items-center justify-center gap-2">
            <Trash2 className="w-4 h-4" />
            Reset Local Demo Data
          </button>
        )}
      </div>
    </div>
  );
}

/* ============ GUEST PROMPT HELPER ============ */
function GuestPrompt({ icon, title, message, cta }: { icon: React.ReactNode; title: string; message: string; cta: string }) {
  const { navigate } = useAuth();
  return (
    <div className="bx-fade-in max-w-md mx-auto px-4 py-20 text-center">
      <div className="p-10 rounded-3xl bx-glass-strong border border-[#00d2ff]/30 space-y-4">
        <div className="flex justify-center">{icon}</div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-xs text-gray-400 leading-relaxed">{message}</p>
        <button onClick={() => navigate('login')} className="px-6 py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 inline-flex items-center gap-2">
          <LogIn className="w-4 h-4" />
          {cta}
        </button>
      </div>
    </div>
  );
}
