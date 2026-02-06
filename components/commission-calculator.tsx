'use client';

import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';

export function CommissionCalculator() {
  const [shipments, setShipments] = useState(100);
  const [lateRate, setLateRate] = useState(12);

  // Estimate based on: monthlyShipments × 0.12 late rate × £12 avg refund × 0.8 customer share
  const effectiveLateRate = lateRate / 100;
  const avgRefund = 12;
  const customerShare = 0.8;

  const customerSavings =
    Math.round(shipments * effectiveLateRate * avgRefund * customerShare) || 0;
  const customerSavingsYear = customerSavings * 12;
  const customerSavingsThreeYear = customerSavings * 36;

  return (
    <div className="card border-blue-200/60 bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-blue-50/80 p-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-lg bg-blue-100 p-2">
          <Calculator className="h-5 w-5 text-blue-600" />
        </div>
        <h3 className="font-semibold text-gray-900">Commission Calculator</h3>
      </div>

      <div className="space-y-5">
        {/* Shipment volume presets */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Monthly shipments</label>
            <span className="text-sm font-bold text-blue-700">{shipments}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[50, 100, 250, 500, 1000].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setShipments(value)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  shipments === value
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {value.toLocaleString()}
              </button>
            ))}
          </div>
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
            Based on an assumed 12% late delivery rate. Actual rates vary by carrier and season.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 space-y-3 rounded-xl border border-gray-200/60 bg-white/80 p-4 text-sm shadow-sm backdrop-blur">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">Customer saves per month</p>
          <p className="font-semibold text-green-600">
            £{customerSavings.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-gray-600">Customer saves per year</p>
          <p className="font-semibold text-green-600">
            £{customerSavingsYear.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-gray-600">3-year value</p>
          <p className="font-semibold text-green-600">
            £{customerSavingsThreeYear.toLocaleString()}
          </p>
        </div>
        <div className="mt-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-800">
          <span className="font-semibold">Your money back:</span>{' '}
          <span>£{customerSavings.toLocaleString()}/month</span>
        </div>
      </div>
    </div>
  );
}


