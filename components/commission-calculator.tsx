'use client';

import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';

export function CommissionCalculator() {
  const [shipments, setShipments] = useState(100);
  const [lateRate, setLateRate] = useState(12);
  const avgCost = 15; // £15 average shipping cost

  const lateDeliveries = Math.round(shipments * (lateRate / 100));
  const totalRefunds = lateDeliveries * avgCost;
  const yourCommission = totalRefunds * 0.2;
  const customerSavings = totalRefunds * 0.8;

  return (
    <div className="card border-blue-200/60 bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-blue-50/80 p-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-lg bg-blue-100 p-2">
          <Calculator className="h-5 w-5 text-blue-600" />
        </div>
        <h3 className="font-semibold text-gray-900">Commission Calculator</h3>
      </div>

      <div className="space-y-5">
        {/* Shipments Slider */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Monthly Shipments</label>
            <span className="text-sm font-bold text-blue-700">{shipments}</span>
          </div>
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={shipments}
            onChange={(e) => setShipments(parseInt(e.target.value, 10))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-blue-200 accent-blue-600"
          />
        </div>

        {/* Late Rate Slider */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Late Delivery Rate</label>
            <span className="text-sm font-bold text-amber-600">{lateRate}%</span>
          </div>
          <input
            type="range"
            min="5"
            max="25"
            value={lateRate}
            onChange={(e) => setLateRate(parseInt(e.target.value, 10))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-amber-200 accent-amber-500"
          />
          <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
            <Info className="h-3 w-3" />
            Industry average: 8-15%
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200/60 bg-white/80 p-4 text-center shadow-sm backdrop-blur">
          <p className="mb-1 text-xs text-gray-600">Customer Saves</p>
          <p className="text-xl font-bold text-green-600">
            £{customerSavings.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-gray-500">{lateDeliveries} refunds</p>
        </div>

        <div className="rounded-xl border border-blue-200/60 bg-white/80 p-4 text-center shadow-sm backdrop-blur">
          <p className="mb-1 text-xs text-gray-600">You Earn (20%)</p>
          <p className="text-xl font-bold text-blue-600">
            £{yourCommission.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-gray-500">per month</p>
        </div>
      </div>
    </div>
  );
}


