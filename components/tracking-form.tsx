'use client';

import { useState } from 'react';
import { Search, ChevronDown, ArrowRight, Info } from 'lucide-react';

export function TrackingForm() {
  const [volume, setVolume] = useState('51-100');
  const [monthlySpend, setMonthlySpend] = useState<number | ''>('');
  const [carrier, setCarrier] = useState('UPS');
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<number | null>(null);

  const getVolumeMultiplier = (v: string) => {
    switch (v) {
      case '10-50':
        return 30;
      case '51-100':
        return 75;
      case '101-250':
        return 175;
      case '251-500':
        return 375;
      case '500+':
        return 600;
      default:
        return 75;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!monthlySpend) return;

    setLoading(true);
    // Simple central estimate at 10% of annual spend based on 8–12% industry late rate
    const annualSpend = Number(monthlySpend) * 12;
    const centralRate = 0.1;
    const est = Math.round(annualSpend * centralRate);
    // Nudge estimate slightly by volume multiplier for a bit of variation
    const volumeFactor = getVolumeMultiplier(volume) / 300;
    setEstimate(Math.round(est * (0.9 + volumeFactor * 0.1)));
    setLoading(false);
  };

  return (
    <div className="card card-hover p-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-lg bg-blue-50 p-2">
          <Search className="h-5 w-5 text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">Free Refund Estimate</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Monthly shipment volume */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Monthly shipment volume
          </label>
          <div className="relative">
            <select
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              className="input appearance-none cursor-pointer"
            >
              <option value="10-50">10–50</option>
              <option value="51-100">51–100</option>
              <option value="101-250">101–250</option>
              <option value="251-500">251–500</option>
              <option value="500+">500+</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-3.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Monthly spend */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Average monthly shipping spend (£)
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              value={monthlySpend}
              onChange={(e) =>
                setMonthlySpend(e.target.value === '' ? '' : Number(e.target.value))
              }
              placeholder="e.g. 5,000"
              className="input"
            />
          </div>
        </div>

        {/* Primary carrier */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Primary carrier</label>
          <div className="relative">
            <select
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              className="input appearance-none cursor-pointer"
            >
              <option value="UPS">UPS</option>
              <option value="FedEx">FedEx</option>
              <option value="DHL">DHL</option>
              <option value="Royal Mail">Royal Mail</option>
              <option value="Multiple">Multiple carriers</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-3.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !monthlySpend}
          className="btn-primary w-full"
        >
          {loading ? (
            <>
              <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
              Calculating...
            </>
          ) : (
            <>
              Get Free Refund Estimate
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Estimate Result */}
      {estimate !== null && (
        <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 animate-in">
          <p className="text-sm font-medium text-green-900">
            Estimated annual recoverable refunds:
          </p>
          <p className="mt-1 text-2xl font-bold text-green-700">
            £{estimate.toLocaleString()}
          </p>
          <p className="mt-2 flex items-start gap-2 text-xs text-gray-600">
            <Info className="mt-0.5 h-4 w-4 text-gray-400" />
            <span>
              This is an estimate based on an industry average 8–12% late delivery rate. Actual
              refunds depend on your specific shipment history and carrier terms.
            </span>
          </p>
        </div>
      )}
    </div>
  );
}