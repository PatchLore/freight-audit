'use client';

import { useState } from 'react';
import {
  Search,
  Hash,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';

export function TrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [carrier, setCarrier] = useState('ups');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'dev_key_mvp_2024',
        },
        body: JSON.stringify({ trackingNumber, carrier }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Tracking failed');
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card card-hover p-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-lg bg-blue-50 p-2">
          <Search className="h-5 w-5 text-blue-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">Quick Shipment Check</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Carrier Select */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Carrier</label>
          <div className="relative">
            <select
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              className="input appearance-none cursor-pointer"
            >
              <option value="ups">UPS</option>
              <option value="fedex">FedEx</option>
              <option value="royal_mail">Royal Mail</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-3.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Tracking Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Tracking Number</label>
          <div className="relative">
            <Hash className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="1Z999AA10123456784"
              className="input pl-11"
            />
          </div>
          <p className="text-xs text-gray-500">
            Example tool for checking a single shipment. In practice, most customers share CSV
            exports or reports for us to review on their behalf.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !trackingNumber}
          className="btn-primary w-full"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Tracking...
            </>
          ) : (
            <>
              Track &amp; Check Refund
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 animate-in">
          <AlertCircle className="mt-0.5 h-5 w-5 text-red-600" />
          <div>
            <p className="text-sm font-medium text-red-800">Tracking failed</p>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      {/* Success Result */}
      {result?.data?.isLate && (
        <div className="mt-4 rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50/50 p-5 shadow-sm animate-in">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-green-100 p-2 shadow-sm">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-green-900">Late Delivery Detected</p>
                  <p className="mt-1 text-sm text-green-700">Money-Back Guarantee eligible</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-700">
                    £{result.data.refundAmount}
                  </p>
                  <p className="text-xs text-green-600">Estimated refund</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-green-200 pt-3">
                <span className="text-xs text-green-700">Status: {result.data.status}</span>
                <button className="text-sm font-medium text-green-800 underline hover:text-green-900">
                  View details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* On Time Result */}
      {result?.data && !result.data.isLate && (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 animate-in">
          <CheckCircle2 className="h-5 w-5 text-gray-400" />
          <div>
            <p className="font-medium text-gray-900">On Time Delivery</p>
            <p className="text-sm text-gray-600">No refund available for this shipment</p>
          </div>
        </div>
      )}
    </div>
  );
}



