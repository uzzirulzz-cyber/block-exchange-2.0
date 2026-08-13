'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-store';
import { COINS, formatPrice } from '@/lib/market-data';
import { Coin } from '@/lib/types';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import {
  Zap,
  Shield,
  Wallet,
  CandlestickChart,
  Headset,
  BadgeCheck,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  Layers,
  Globe2,
  Lock,
} from 'lucide-react';

export function HomeView() {
  const { navigate } = useAuth();
  const [coins, setCoins] = useState<Coin[]>(COINS);

  // Live price drift simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setCoins((prev) =>
        prev.map((coin) => {
          const deltaPercent = (Math.random() - 0.49) * 0.003;
          const newPrice = Math.max(coin.basePrice * (1 + deltaPercent), 0.01);
          const newChange = coin.change24h + deltaPercent * 100;
          return {
            ...coin,
            basePrice: newPrice,
            change24h: newChange,
          };
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: <CandlestickChart className="w-6 h-6 text-[#00d2ff]" />, title: 'Advanced TA Indicators', desc: 'Real-time Bollinger Bands, EMA, SMA, and Support/Resistance levels overlaid on every candlestick chart.' },
    { icon: <Zap className="w-6 h-6 text-amber-400" />, title: 'Instant Settlement', desc: 'Binary trades settle automatically in 30s, 60s, or 120s with instant payout crediting.' },
    { icon: <Shield className="w-6 h-6 text-emerald-400" />, title: 'Institutional Security', desc: '256-bit SSL encryption, cold wallet storage, and strict role-based access control protection.' },
    { icon: <Wallet className="w-6 h-6 text-purple-400" />, title: 'Multi-Asset Deposits', desc: 'Support for Bank wire, Credit Card, USDT-TRC20, BTC, ETH, and BNB funding methods.' },
    { icon: <TrendingUp className="w-6 h-6 text-rose-400" />, title: 'High Payout Returns', desc: 'Earn up to 50% profit on 120-second options trades with exact-tick price matching.' },
    { icon: <BadgeCheck className="w-6 h-6 text-cyan-400" />, title: 'Sub-Agent Network', desc: 'Exclusive invitation-code system for agent client management and tiered rewards.' },
    { icon: <Headset className="w-6 h-6 text-[#007bff]" />, title: '24/7 Dedicated Support', desc: 'Live in-app chat widget with direct access to dedicated support admins.' },
    { icon: <Clock className="w-6 h-6 text-yellow-400" />, title: 'Sub-Second Latency', desc: 'High-frequency order routing with precision entry and exit price matching engine.' },
  ];

  const returns = [
    { duration: '30 Seconds', returnPct: '20% Return', desc: 'Fast-paced micro options for rapid volatility trading and quick capital turnover.', color: 'from-[#007bff]/30 to-[#00d2ff]/10', border: 'border-[#007bff]/40' },
    { duration: '60 Seconds', returnPct: '30% Return', desc: 'Balanced 1-minute trades with high accuracy technical signal confirmation.', color: 'from-[#00c853]/30 to-[#00e676]/10', border: 'border-[#00c853]/40' },
    { duration: '120 Seconds', returnPct: '50% Return', desc: 'Maximum payout options ideal for trend breakout strategies and momentum plays.', color: 'from-purple-600/30 to-[#00d2ff]/10', border: 'border-purple-500/40' },
  ];

  const steps = [
    { num: '01', title: 'Register Account', desc: 'Sign up with your sub-agent invitation code in under 60 seconds.' },
    { num: '02', title: 'Fund Wallet', desc: 'Deposit via USDT-TRC20, BTC, ETH, BNB, Bank wire, or Credit Card.' },
    { num: '03', title: 'Analyze Chart', desc: 'Unlock Bollinger Bands, EMA, SMA, and Support/Resistance indicators.' },
    { num: '04', title: 'Place Trade', desc: 'Choose UP or DOWN, pick duration, execute. Settle and earn up to 50%.' },
  ];

  return (
    <div className="bx-fade-in">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 lg:pt-20 pb-16 bx-grid-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bx-glass-soft border border-[#00d2ff]/30 text-xs font-semibold text-[#00d2ff]">
                <span className="bx-pulse-dot" />
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Next-Gen Crypto Binary Terminal</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.05]">
                Trade Crypto Smarter with
                <br className="hidden sm:inline" />
                <span className="bx-text-gradient"> BlockExchange</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Execute binary options trades on top digital assets with precision price feeds, locked technical indicators, and up to{' '}
                <span className="text-emerald-400 font-bold">50% payout returns</span> in 120 seconds.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => navigate('trade')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  Start Trading Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('login')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-gray-200 hover:text-white bx-glass-soft border border-white/15 hover:border-[#007bff] transition-all"
                >
                  Log In
                </button>
              </div>

              {/* Stats Pill */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-md mx-auto lg:mx-0">
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white">50K+</p>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider">Active Traders</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#00d2ff]">$2.4B+</p>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider">Trade Volume</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">&lt; 1s</p>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider">Settlement</p>
                </div>
              </div>
            </div>

            {/* Right Column: Live Price Card */}
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#007bff] to-[#00d2ff] opacity-30 blur-xl animate-pulse" />
              <div className="relative rounded-2xl bx-glass-strong p-6 border border-[#00d2ff]/30 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#F7931A]/20 flex items-center justify-center text-lg font-bold text-[#F7931A]">
                      ₿
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        Bitcoin <span className="text-xs text-gray-400 font-mono">BTC/USDT</span>
                      </h3>
                      <p className="text-xs text-emerald-400 font-semibold">+3.42% 24h</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-extrabold text-white font-mono">{formatPrice(coins[0].basePrice)}</p>
                    <span className="inline-block text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">LIVE</span>
                  </div>
                </div>

                {/* Sparkline Chart */}
                <div className="h-40 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={coins[0].sparkline.map((val, idx) => ({ idx, val }))}>
                      <defs>
                        <linearGradient id="hero-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#00d2ff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                      <Area type="monotone" dataKey="val" stroke="#00d2ff" strokeWidth={3} fillOpacity={1} fill="url(#hero-grad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-white/10">
                  <span>24h High: <strong className="text-white font-mono">{formatPrice(coins[0].high24h)}</strong></span>
                  <span>24h Low: <strong className="text-white font-mono">{formatPrice(coins[0].low24h)}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE TICKER TAPE */}
      <div className="w-full bg-[#0a1222] border-y border-[#00d2ff]/20 py-3 overflow-hidden select-none">
        <div className="bx-ticker-track gap-8 px-4">
          {[...coins, ...coins].map((coin, idx) => (
            <div key={`${coin.symbol}-${idx}`} className="flex items-center gap-3 font-mono text-xs">
              <span className="font-bold text-white">{coin.symbol}</span>
              <span className="text-gray-300">{formatPrice(coin.basePrice)}</span>
              <span className={coin.change24h >= 0 ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                {coin.change24h >= 0 ? '+' : ''}
                {coin.change24h.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 text-[10px] font-bold uppercase tracking-wider text-[#00d2ff]">
            <Layers className="w-3 h-3" />
            Platform Features
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            Why Trade on <span className="bx-text-gradient">BlockExchange?</span>
          </h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">
            Engineered for high-frequency volatility trading with state-of-the-art security, real-time execution, and institutional-grade infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bx-glass border border-white/10 hover:border-[#007bff]/50 hover:bg-[#007bff]/5 transition-all space-y-3 group bx-card-lift"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#00d2ff] transition-colors">{feat.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LIVE CRYPTO MARKETS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Live Cryptocurrency Markets</h2>
            <p className="text-xs text-gray-400 mt-1">Real-time prices and 24h market trends for top trading pairs.</p>
          </div>
          <button
            onClick={() => navigate('markets')}
            className="text-xs font-bold text-[#00d2ff] hover:underline flex items-center gap-1"
          >
            View All Markets
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coins.slice(0, 8).map((coin) => (
            <div
              key={coin.symbol}
              className="p-5 rounded-2xl bx-glass border border-white/10 hover:border-[#007bff]/50 transition-all flex flex-col justify-between space-y-4 bx-card-lift"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                    style={{ backgroundColor: coin.color + '40', color: coin.color }}
                  >
                    {coin.symbol[0]}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{coin.name}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{coin.symbol}/USDT</p>
                  </div>
                </div>
                <span className={`text-xs font-bold font-mono ${coin.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {coin.change24h >= 0 ? '+' : ''}
                  {coin.change24h.toFixed(2)}%
                </span>
              </div>

              <div>
                <p className="text-lg font-extrabold text-white font-mono">{formatPrice(coin.basePrice)}</p>
                <p className="text-[10px] text-gray-400">Vol: {coin.volume24h}</p>
              </div>

              <button
                onClick={() => navigate('trade')}
                className="w-full py-2 rounded-lg text-xs font-bold text-white bx-blue-gradient hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
              >
                Trade {coin.symbol}
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TRADING RETURNS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            <TrendingUp className="w-3 h-3" />
            Payout Tiers
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Binary Options Payout Tiers</h2>
          <p className="text-xs text-gray-400">High yield fixed returns based on option duration times.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {returns.map((ret, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-gradient-to-br ${ret.color} border ${ret.border} bx-glass space-y-4 text-center bx-card-lift`}
            >
              <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-white">
                {ret.duration}
              </div>
              <h3 className="text-3xl font-black text-white">{ret.returnPct}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{ret.desc}</p>
              <button
                onClick={() => navigate('trade')}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bx-blue-gradient shadow-md hover:opacity-90"
              >
                Trade {ret.duration}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HOW IT WORKS STEPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Start Trading in 4 Simple Steps</h2>
          <p className="text-xs text-gray-400">From registration to your first binary options trade in minutes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-6 rounded-2xl bx-glass border border-white/10 space-y-3">
              <div className="text-4xl font-black bx-text-gradient">{step.num}</div>
              <h3 className="text-base font-bold text-white">{step.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
              {idx < steps.length - 1 && (
                <ArrowRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00d2ff]/50" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. TRUSTED BY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Globe2 className="w-7 h-7 text-[#00d2ff]" />, stat: '120+', label: 'Countries Supported' },
            { icon: <Lock className="w-7 h-7 text-emerald-400" />, stat: '256-bit', label: 'SSL Encryption' },
            { icon: <Zap className="w-7 h-7 text-amber-400" />, stat: '< 1s', label: 'Trade Settlement' },
            { icon: <Shield className="w-7 h-7 text-purple-400" />, stat: '99.99%', label: 'Uptime SLA' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bx-glass-soft border border-white/10 text-center space-y-2">
              <div className="flex justify-center">{item.icon}</div>
              <p className="text-2xl font-extrabold text-white">{item.stat}</p>
              <p className="text-[11px] text-gray-400 uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl p-8 sm:p-12 bx-blue-gradient-deep bx-glow overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 bx-grid-bg opacity-30" />
          <div className="relative space-y-3 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black text-white">Ready to Start Trading?</h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              Create your account in seconds, access live technical chart indicators, and start trading binary options on top cryptos now.
            </p>
          </div>
          <button
            onClick={() => navigate('register')}
            className="relative px-8 py-4 rounded-xl text-sm font-bold text-[#050b18] bg-white hover:bg-blue-50 shadow-2xl transition-all whitespace-nowrap"
          >
            Register Account
          </button>
        </div>
      </section>
    </div>
  );
}
