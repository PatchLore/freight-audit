'use client';

import { useEffect, useState } from 'react';
import { Package, AlertTriangle, PoundSterling, TrendingUp } from 'lucide-react';

export function StatsCards() {
  const [stats, setStats] = useState({
    total: 0,
    late: 0,
    refunds: 0,
    loading: true,
  });

  useEffect(() => {
    fetch('/api/analytics', { headers: { 'x-api-key': 'dev_key_mvp_2024' } })
      .then((r) => r.json())
      .then((data) => {
        setStats({
          total: data.summary?.total_shipments || 0,
          late: data.summary?.late_count || 0,
          refunds: data.summary?.potential_refunds || 0,
          loading: false,
        });
      });
  }, []);

  if (stats.loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card p-6 animate-pulse">
            <div className="mb-2 h-8 w-24 rounded bg-gray-200" />
            <div className="h-4 w-16 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: 'Shipments Reviewed',
      value: stats.total,
      change: '+12%',
      icon: Package,
      color: 'blue',
      gradient: 'from-blue-500/10 to-blue-600/5',
    },
    {
      title: 'Shipments Flagged Late',
      value: stats.late,
      change: stats.total > 0 ? `${((stats.late / stats.total) * 100).toFixed(1)}%` : '0%',
      icon: AlertTriangle,
      color: 'amber',
      gradient: 'from-amber-500/10 to-orange-500/5',
    },
    {
      title: 'Refunds Identified',
      value: `£${stats.refunds.toFixed(2)}`,
      change: `${stats.late} shipments under claim`,
      icon: PoundSterling,
      color: 'green',
      gradient: 'from-green-500/10 to-emerald-500/5',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        const isPositive = card.color === 'green';

        return (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-lg"
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
            />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                  {card.value}
                </p>
                <div className="mt-2 flex items-center gap-1">
                  <TrendingUp
                    className={`h-3.5 w-3.5 ${
                      isPositive ? 'text-green-600' : 'text-gray-500'
                    }`}
                  />
                  <p
                    className={`text-sm font-medium ${
                      isPositive ? 'text-green-600' : 'text-gray-500'
                    }`}
                  >
                    {card.change}
                  </p>
                </div>
              </div>

              <div
                className={`rounded-xl p-3 ${
                  card.color === 'blue'
                    ? 'bg-blue-50 text-blue-600'
                    : card.color === 'amber'
                      ? 'bg-amber-50 text-amber-600'
                      : 'bg-green-50 text-green-600'
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

