'use client';

import { useState, useRef } from 'react';
import { Upload, FileText, Download, Loader2, CheckCircle2 } from 'lucide-react';

export function BatchUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [carrier, setCarrier] = useState('ups');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected?.name.endsWith('.csv')) {
      setFile(selected);
      setResult(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('carrier', carrier);

    try {
      const res = await fetch('/api/batch', {
        method: 'POST',
        headers: { 'x-api-key': 'dev_key_mvp_2024' },
        body: formData,
      });
      const data = await res.json();
      setResult(data.results);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    const csv = 'tracking_number\n1Z999AA10123456784\n1Z999AA10123456785';
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template.csv';
    a.click();
  };

  return (
    <div className="card card-hover p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-indigo-50 p-2">
          <Upload className="h-5 w-5 text-indigo-600" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">Batch Upload</h2>
      </div>

      <div className="mb-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
        <p className="mb-2 text-sm text-gray-600">
          Share a CSV export of shipments (one tracking number per line) for our team to review.
        </p>
        <button
          onClick={downloadTemplate}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          <Download className="h-4 w-4" />
          Download template
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Carrier</label>
          <select
            value={carrier}
            onChange={(e) => setCarrier(e.target.value)}
            className="input"
          >
            <option value="ups">UPS</option>
            <option value="fedex">FedEx</option>
          </select>
        </div>

        <div
          onClick={() => fileInputRef.current?.click()}
          className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${
            file
              ? 'border-green-300 bg-green-50'
              : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
          }`}
        >
          <FileText
            className={`mx-auto mb-2 h-8 w-8 ${
              file ? 'text-green-600' : 'text-gray-400'
            }`}
          />
            <p className="text-sm font-medium text-gray-600">
              {file ? file.name : 'Click to select CSV file'}
            </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <button type="submit" disabled={loading || !file} className="btn-primary w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            'Upload for Free Review'
          )}
        </button>
      </form>

      {/* 3-step visual process */}
      <div className="mt-5 rounded-xl bg-gray-50 p-4 text-xs text-gray-700">
        <p className="mb-2 font-medium text-gray-900">What happens next</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[11px] font-semibold text-white">
              1
            </span>
            <span>Upload CSV</span>
          </div>
          <span className="hidden text-gray-400 sm:inline">
            →
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-semibold text-white">
              2
            </span>
            <span>We review within 24–48 hours</span>
          </div>
          <span className="hidden text-gray-400 sm:inline">
            →
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-semibold text-white">
              3
            </span>
            <span>You get a refund report</span>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-gray-500">
          Our team manually reviews every file. No automated filing happens without your approval.
        </p>
      </div>

      {result && (
        <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 animate-in">
          <div className="mb-2 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <p className="font-semibold text-green-900">Batch Complete</p>
          </div>
          <div className="space-y-1 text-sm text-green-800">
            <p>
              Processed: {result.processed} / {result.total}
            </p>
            <p>Late deliveries: {result.late}</p>
            <p className="font-bold">
              Total refunds: £{result.totalRefund.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}



