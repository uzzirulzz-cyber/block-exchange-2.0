'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AuthUser, View, Role, Trade, Transaction, AppNotification } from './types';

export const SEEDED_SUB_AGENTS: { email: string; code: string; name: string }[] = [
  { email: 'subagent1@trade1.com', code: 'PB-AG001', name: 'Sub-Agent Alpha (PB-AG001)' },
  { email: 'subagent2@trade2.com', code: 'PB-AG002', name: 'Sub-Agent Beta (PB-AG002)' },
  { email: 'subagent3@trade3.com', code: 'PB-AG003', name: 'Sub-Agent Gamma (PB-AG003)' },
  { email: 'subagent4@trade4.com', code: 'PB-AG004', name: 'Sub-Agent Delta (PB-AG004)' },
  { email: 'subagent5@trade5.com', code: 'PB-AG005', name: 'Sub-Agent Epsilon (PB-AG005)' },
];

export const SUPER_ADMIN_USER: AuthUser = {
  id: 'admin-001',
  uid: 'ADM-889900',
  email: 'trademanager@trade.com',
  name: 'BlockExchange Super Admin',
  role: 'SUPER_ADMIN',
  balance: 999999,
  frozenFunds: 0,
  vipLevel: 99,
  phone: '+1 800-555-0199',
  country: 'United States',
  kycStatus: 'VERIFIED',
  status: 'ACTIVE',
  walletLocked: false,
  mustChangePassword: false,
  registeredAt: '2026-01-01T00:00:00.000Z',
  lastLoginAt: new Date().toISOString(),
};

export const MOCK_USERS_SEED: AuthUser[] = [
  SUPER_ADMIN_USER,
  ...SEEDED_SUB_AGENTS.map((sa, idx) => ({
    id: `subagent-${idx + 1}`,
    uid: `AG-${1000 + idx}`,
    email: sa.email,
    name: sa.name,
    role: 'SUB_AGENT' as Role,
    balance: 50000,
    frozenFunds: 0,
    vipLevel: 5,
    phone: `+1 555-010${idx}`,
    country: 'United States',
    kycStatus: 'VERIFIED' as const,
    status: 'ACTIVE' as const,
    walletLocked: false,
    mustChangePassword: true,
    invitationCode: sa.code,
    registeredAt: '2026-01-15T00:00:00.000Z',
  })),
  {
    id: 'cust-101',
    uid: 'BX-994821',
    email: 'trader1@gmail.com',
    name: 'Alex Rivera',
    role: 'CUSTOMER',
    balance: 1250.5,
    frozenFunds: 100,
    vipLevel: 2,
    phone: '+1 415-555-2671',
    country: 'United States',
    kycStatus: 'VERIFIED',
    status: 'ACTIVE',
    walletLocked: false,
    linkedSubAgentId: 'subagent-1',
    registeredAt: '2026-02-01T12:00:00.000Z',
  },
  {
    id: 'cust-102',
    uid: 'BX-334102',
    email: 'sarah.k@crypto.io',
    name: 'Sarah Chen',
    role: 'CUSTOMER',
    balance: 5400.0,
    frozenFunds: 0,
    vipLevel: 3,
    phone: '+44 20-7946-0912',
    country: 'United Kingdom',
    kycStatus: 'VERIFIED',
    status: 'ACTIVE',
    walletLocked: false,
    linkedSubAgentId: 'subagent-1',
    registeredAt: '2026-02-05T14:20:00.000Z',
  },
  {
    id: 'cust-103',
    uid: 'BX-772109',
    email: 'david.m@finance.de',
    name: 'David Müller',
    role: 'CUSTOMER',
    balance: 820.0,
    frozenFunds: 0,
    vipLevel: 1,
    phone: '+49 30-123456',
    country: 'Germany',
    kycStatus: 'PENDING',
    status: 'ACTIVE',
    walletLocked: false,
    linkedSubAgentId: 'subagent-2',
    registeredAt: '2026-02-08T09:15:00.000Z',
  },
];

export const MOCK_TRADES_SEED: Trade[] = [
  {
    id: 'trd-8801',
    userId: 'cust-101',
    userEmail: 'trader1@gmail.com',
    userName: 'Alex Rivera',
    symbol: 'BTC',
    direction: 'UP',
    duration: 60,
    amount: 100,
    entryPrice: 94500,
    exitPrice: 94820,
    payoutRate: 0.3,
    profit: 30,
    status: 'SETTLED',
    result: 'WIN',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    expiresAt: new Date(Date.now() - 3540000).toISOString(),
    settledAt: new Date(Date.now() - 3540000).toISOString(),
  },
  {
    id: 'trd-8802',
    userId: 'cust-102',
    userEmail: 'sarah.k@crypto.io',
    userName: 'Sarah Chen',
    symbol: 'ETH',
    direction: 'UP',
    duration: 120,
    amount: 250,
    entryPrice: 3380,
    exitPrice: 3410,
    payoutRate: 0.5,
    profit: 125,
    status: 'SETTLED',
    result: 'WIN',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    expiresAt: new Date(Date.now() - 7080000).toISOString(),
    settledAt: new Date(Date.now() - 7080000).toISOString(),
  },
  {
    id: 'trd-8803',
    userId: 'cust-101',
    userEmail: 'trader1@gmail.com',
    userName: 'Alex Rivera',
    symbol: 'SOL',
    direction: 'DOWN',
    duration: 30,
    amount: 50,
    entryPrice: 215.4,
    exitPrice: 213.1,
    payoutRate: 0.2,
    profit: 10,
    status: 'SETTLED',
    result: 'WIN',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    expiresAt: new Date(Date.now() - 1770000).toISOString(),
    settledAt: new Date(Date.now() - 1770000).toISOString(),
  },
];

export const MOCK_TRANSACTIONS_SEED: Transaction[] = [
  {
    id: 'tx-1001',
    userId: 'cust-101',
    userEmail: 'trader1@gmail.com',
    userName: 'Alex Rivera',
    type: 'DEPOSIT',
    amount: 1500,
    method: 'USDT-TRC20',
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'tx-1002',
    userId: 'cust-102',
    userEmail: 'sarah.k@crypto.io',
    userName: 'Sarah Chen',
    type: 'DEPOSIT',
    amount: 5000,
    method: 'Bank Wire',
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'tx-1003',
    userId: 'cust-101',
    userEmail: 'trader1@gmail.com',
    userName: 'Alex Rivera',
    type: 'TRADE_PROFIT',
    amount: 40,
    method: 'BTC UP 60s',
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export const MOCK_NOTIFICATIONS_SEED: AppNotification[] = [
  {
    id: 'ntf-001',
    userId: 'cust-101',
    title: 'Trade Settled — WIN',
    body: 'Your BTC UP 60s trade settled in your favor. +$30.00 USDT credited.',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 3500000).toISOString(),
  },
  {
    id: 'ntf-002',
    userId: 'cust-101',
    title: 'Deposit Confirmed',
    body: 'Your USDT-TRC20 deposit of $1,500.00 has been credited to your wallet.',
    type: 'success',
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'ntf-003',
    userId: 'cust-102',
    title: 'Welcome to BlockExchange Ultra',
    body: 'Your account is fully verified. Start trading binary options now.',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

interface AuthState {
  user: AuthUser | null;
  view: View;
  usersList: AuthUser[];
  tradesList: Trade[];
  transactionsList: Transaction[];
  notificationsList: AppNotification[];
  watchlist: string[];
  currencyUnit: 'USDT' | 'IDR';
  showPasswordModal: boolean;
  showSupportChat: boolean;

  navigate: (v: View) => void;
  setView: (v: View) => void;
  setUser: (u: AuthUser) => void;
  logout: () => void;
  setCurrencyUnit: (u: 'USDT' | 'IDR') => void;
  toggleWatchlist: (sym: string) => void;
  addTrade: (t: Trade) => void;
  settleTrade: (id: string, exit: number, result: 'WIN' | 'LOSE' | 'DRAW', profit: number) => void;
  addTransaction: (t: Transaction) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (userId: string) => void;
  depositFunds: (amount: number, method: string) => void;
  withdrawFunds: (amount: number, method: string) => void;
  setShowPasswordModal: (s: boolean) => void;
  setShowSupportChat: (s: boolean) => void;
  updateUserBalance: (userId: string, newBalance: number) => void;
  freezeUser: (userId: string) => void;
  reset: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      view: 'home',
      usersList: MOCK_USERS_SEED,
      tradesList: MOCK_TRADES_SEED,
      transactionsList: MOCK_TRANSACTIONS_SEED,
      notificationsList: MOCK_NOTIFICATIONS_SEED,
      watchlist: ['BTC', 'ETH', 'SOL'],
      currencyUnit: 'USDT',
      showPasswordModal: false,
      showSupportChat: false,

      navigate: (v) => {
        set({ view: v });
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
      setView: (v) => set({ view: v }),
      setUser: (u) =>
        set((state) => ({
          user: u,
          usersList: state.usersList.some((x) => x.id === u.id)
            ? state.usersList.map((x) => (x.id === u.id ? u : x))
            : [...state.usersList, u],
        })),
      logout: () => set({ user: null, view: 'home' }),
      setCurrencyUnit: (u) => set({ currencyUnit: u }),
      toggleWatchlist: (sym) =>
        set((state) => ({
          watchlist: state.watchlist.includes(sym)
            ? state.watchlist.filter((s) => s !== sym)
            : [...state.watchlist, sym],
        })),
      addTrade: (t) => set((state) => ({ tradesList: [t, ...state.tradesList] })),
      settleTrade: (id, exit, result, profit) =>
        set((state) => {
          const trade = state.tradesList.find((t) => t.id === id);
          if (!trade) return state;
          const updatedTrade: Trade = {
            ...trade,
            exitPrice: exit,
            result,
            profit,
            status: 'SETTLED',
            settledAt: new Date().toISOString(),
          };
          const updatedUser =
            state.user && state.user.id === trade.userId
              ? {
                  ...state.user,
                  balance: state.user.balance + profit,
                }
              : state.user;
          const txType = profit >= 0 ? 'TRADE_PROFIT' : 'TRADE_LOSS';
          const newTx: Transaction = {
            id: `tx-${Date.now()}`,
            userId: trade.userId,
            userEmail: trade.userEmail,
            userName: trade.userName,
            type: txType,
            amount: Math.abs(profit),
            method: `${trade.symbol} ${trade.direction} ${trade.duration}s`,
            status: 'APPROVED',
            createdAt: new Date().toISOString(),
          };
          return {
            tradesList: state.tradesList.map((t) => (t.id === id ? updatedTrade : t)),
            user: updatedUser,
            transactionsList: [newTx, ...state.transactionsList],
          };
        }),
      addTransaction: (t) => set((state) => ({ transactionsList: [t, ...state.transactionsList] })),
      markNotificationRead: (id) =>
        set((state) => ({
          notificationsList: state.notificationsList.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),
      markAllNotificationsRead: (userId) =>
        set((state) => ({
          notificationsList: state.notificationsList.map((n) =>
            n.userId === userId ? { ...n, read: true } : n
          ),
        })),
      depositFunds: (amount, method) => {
        const state = get();
        if (!state.user) return;
        const newBalance = state.user.balance + amount;
        const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          userId: state.user.id,
          userEmail: state.user.email,
          userName: state.user.name,
          type: 'DEPOSIT',
          amount,
          method,
          status: 'APPROVED',
          createdAt: new Date().toISOString(),
        };
        const newNtf: AppNotification = {
          id: `ntf-${Date.now()}`,
          userId: state.user.id,
          title: 'Deposit Confirmed',
          body: `Your ${method} deposit of $${amount.toFixed(2)} has been credited to your wallet.`,
          type: 'success',
          read: false,
          createdAt: new Date().toISOString(),
        };
        set({
          user: { ...state.user, balance: newBalance },
          transactionsList: [newTx, ...state.transactionsList],
          notificationsList: [newNtf, ...state.notificationsList],
        });
      },
      withdrawFunds: (amount, method) => {
        const state = get();
        if (!state.user) return;
        const newBalance = Math.max(state.user.balance - amount, 0);
        const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          userId: state.user.id,
          userEmail: state.user.email,
          userName: state.user.name,
          type: 'WITHDRAW',
          amount,
          method,
          status: 'PENDING',
          createdAt: new Date().toISOString(),
        };
        set({
          user: { ...state.user, balance: newBalance },
          transactionsList: [newTx, ...state.transactionsList],
        });
      },
      setShowPasswordModal: (s) => set({ showPasswordModal: s }),
      setShowSupportChat: (s) => set({ showSupportChat: s }),
      updateUserBalance: (userId, newBalance) =>
        set((state) => ({
          usersList: state.usersList.map((u) => (u.id === userId ? { ...u, balance: newBalance } : u)),
          user: state.user && state.user.id === userId ? { ...state.user, balance: newBalance } : state.user,
        })),
      freezeUser: (userId) =>
        set((state) => ({
          usersList: state.usersList.map((u) =>
            u.id === userId
              ? { ...u, status: u.status === 'FROZEN' ? 'ACTIVE' : 'FROZEN' }
              : u
          ),
        })),
      reset: () =>
        set({
          user: null,
          view: 'home',
          usersList: MOCK_USERS_SEED,
          tradesList: MOCK_TRADES_SEED,
          transactionsList: MOCK_TRANSACTIONS_SEED,
          notificationsList: MOCK_NOTIFICATIONS_SEED,
          watchlist: ['BTC', 'ETH', 'SOL'],
        }),
    }),
    {
      name: 'blockexchange-ultra-v1',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') return localStorage;
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      partialize: (state) => ({
        user: state.user,
        view: state.view,
        usersList: state.usersList,
        tradesList: state.tradesList,
        transactionsList: state.transactionsList,
        notificationsList: state.notificationsList,
        watchlist: state.watchlist,
        currencyUnit: state.currencyUnit,
      }),
    }
  )
);
