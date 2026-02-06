'use client';

import { useEffect, useState } from 'react';
import { Wallet, FileText, ArrowUpRight, Loader2 } from 'lucide-react';

export function ClaimsList() {
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filingId, setFilingId] = useState<number | null>(null);

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const res = await fetch('/api/claims', {
        headers: { 'x-api-key': 'dev_key_mvp_2024' },
      });
      const data = await res.json();
      setClaims(data.claims || []);
    } catch (error) {
      console.error('Failed to fetch claims:', error);
    } finally {
      setLoading(false);
    }
  };

  const fileClaim = async (id: number) => {
    setFilingId(id);
    try {
      await fetch('/api/claims', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'dev_key_mvp_2024',
        },
        body: JSON.stringify({ shipmentId: id }),
      });
      await fetchClaims();
    } catch (error) {
      console.error('Failed to file claim:', error);
    } finally {
      setFilingId(null);
    }
  };

  if (loading) {
    return (
      <div className="card flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/50 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-green-100 p-1.5">
            <Wallet className="h-5 w-5 text-green-600" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Refund Recovery Reports</h2>
        </div>
        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
          {claims.length} claims
        </span>
      </div>

      {/* Claims List */}
      <div className="divide-y divide-gray-200">
        {claims.map((claim) => (
          <div
            key={claim.id}
            className="group flex items-center justify-between px-6 py-4 transition-all duration-200 hover:bg-gray-50/80"
          >
            <div className="flex items-center gap-4">
              {/* Carrier Badge */}
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-xs font-bold uppercase tracking-wider text-gray-600">
                {claim.carrier}
              </div>

              <div>
                <p className="font-mono text-sm font-semibold text-gray-900">
                  {claim.tracking_number}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Identified as late based on records you’ve shared
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">£{claim.refund_amount}</p>
                <p className="text-xs text-gray-500">Estimated refund</p>
              </div>

              <button
                onClick={() => fileClaim(claim.id)}
                disabled={filingId === claim.id}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white opacity-0 transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 group-hover:opacity-100 disabled:opacity-50"
              >
                {filingId === claim.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    File Claim
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {claims.length === 0 && (
        <div className="px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
            <FileText className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-base font-semibold text-gray-900">No refunds identified yet</h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-gray-500">
            Share shipment records with us (CSV exports or reports) and we’ll review them for late
            deliveries and eligible refunds.
          </p>
        </div>
      )}

      {/* Footer Summary */}
      {claims.length > 0 && (
        <div className="border-t border-gray-200 bg-gray-50/50 px-6 py-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              Total refund potential:{' '}
              <span className="font-semibold text-gray-900">
                £
                {claims
                  .reduce((sum, c) => sum + c.refund_amount, 0)
                  .toFixed(2)}
              </span>
            </span>
            <button className="font-medium text-blue-600 hover:text-blue-700">
              Export CSV
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

