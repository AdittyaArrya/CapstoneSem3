import { useState, useEffect, useCallback } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { AlertTriangle, TrendingDown, TrendingUp, Target, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export default function DashboardPage() {
  const { user, updateBudget } = useAuth();
  const [summary, setSummary] = useState(null);
  const [budgetInput, setBudgetInput] = useState(user?.monthlyBudget || 15000);
  const [budgetMsg, setBudgetMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchSummary = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/expenses/summary');
      setSummary(data);
      setBudgetInput(data.monthlyBudget);
    } catch (err) {
      console.error('Failed to load summary:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const handleBudgetSave = async (e) => {
    e.preventDefault();
    if (Number(budgetInput) < 0) return;
    await updateBudget(Number(budgetInput));
    setBudgetMsg('Budget updated');
    setTimeout(() => setBudgetMsg(''), 2500);
    fetchSummary();
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-slate-500 text-sm">
        Loading financial overview...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Financial Dashboard</h1>
          <p className="text-sm text-slate-500">{summary?.month} Overview</p>
        </div>

        <form onSubmit={handleBudgetSave} className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-600">Monthly Budget (₹):</label>
          <input
            type="number"
            min="0"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            className="w-28 px-3 py-1.5 rounded-lg border border-slate-300 text-sm bg-white"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer"
          >
            Save
          </button>
          {budgetMsg && <span className="text-xs text-emerald-600 font-medium">{budgetMsg}</span>}
        </form>
      </div>

      {/* Extra Feature #1: Budget Threshold Alert Banner */}
      {summary?.alertLevel === 'exceeded' && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3 text-sm">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <div>
            <span className="font-semibold">Monthly Budget Exceeded!</span> You have spent ₹
            {summary.totalExpense.toLocaleString()} out of ₹{summary.monthlyBudget.toLocaleString()}{' '}
            ({summary.budgetUsedPercent}%).
          </div>
        </div>
      )}

      {summary?.alertLevel === 'warning' && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center gap-3 text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <span className="font-semibold">Budget Warning (80%+ Used):</span> You have used{' '}
            {summary.budgetUsedPercent}% of your ₹{summary.monthlyBudget.toLocaleString()} monthly
            budget.
          </div>
        </div>
      )}

      {summary?.alertLevel === 'healthy' && summary?.monthlyBudget > 0 && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            Budget on track: <span className="font-semibold">{summary.budgetUsedPercent}%</span> of
            ₹{summary.monthlyBudget.toLocaleString()} used (₹
            {Math.max(0, summary.remainingBudget).toLocaleString()} remaining).
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Monthly Income</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-600">
            ₹{(summary?.totalIncome || 0).toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Monthly Expenses</span>
            <TrendingDown className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold text-rose-600">
            ₹{(summary?.totalExpense || 0).toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Net Monthly Balance</span>
            <Target className="w-4 h-4 text-indigo-600" />
          </div>
          <p
            className={`text-2xl font-bold ${
              (summary?.netBalance || 0) >= 0 ? 'text-slate-900' : 'text-rose-600'
            }`}
          >
            ₹{(summary?.netBalance || 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Category Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          Expense Breakdown by Category (This Month)
        </h2>
        {summary?.categoryBreakdown?.length > 0 ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.categoryBreakdown}>
                <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => [`₹${Number(val).toLocaleString()}`, 'Spent']} />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {summary.categoryBreakdown.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-10 text-center">
            No expense records for the current month yet. Add a transaction to see charts.
          </p>
        )}
      </div>
    </div>
  );
}