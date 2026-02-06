import { Navigation } from '@/components/navigation';
import { StatsCards } from '@/components/stats-cards';
import { TrackingForm } from '@/components/tracking-form';
import { ClaimsList } from '@/components/claims-list';
import { CommissionCalculator } from '@/components/commission-calculator';
import { BatchUpload } from '@/components/batch-upload';
import { FileText, ClipboardList, CreditCard, Percent } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="mb-10">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            We Recover Late Delivery Shipping Refunds — You Don’t Lift a Finger
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-gray-600">
            FreightAudit reviews your shipment records, files eligible claims, and returns lost
            shipping fees. No software setup. No upfront cost. We only earn a percentage of refunds
            we recover for you.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn-primary">Get Refunds Recovered</button>
            <button className="btn-secondary">See How It Works</button>
          </div>
        </div>

        {/* How it works */}
        <section aria-labelledby="how-it-works-title" className="mb-10">
          <h2
            id="how-it-works-title"
            className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
          >
            How FreightAudit Works
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            A human-led, contingency-based service built for small and mid-sized shippers.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="card p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
                <p className="text-sm font-semibold text-gray-900">You Send Shipment Records</p>
              </div>
              <p className="text-sm text-gray-600">
                CSV exports, invoices, or tracking reports you already have from your carriers.
              </p>
            </div>

            <div className="card p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="rounded-lg bg-emerald-50 p-2">
                  <ClipboardList className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="text-sm font-semibold text-gray-900">We Review &amp; File Claims</p>
              </div>
              <p className="text-sm text-gray-600">
                Our team reviews late deliveries in your shipment records and submits eligible
                claims on your behalf.
              </p>
            </div>

            <div className="card p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="rounded-lg bg-indigo-50 p-2">
                  <CreditCard className="h-4 w-4 text-indigo-600" />
                </div>
                <p className="text-sm font-semibold text-gray-900">Refunds Are Issued by Carriers</p>
              </div>
              <p className="text-sm text-gray-600">
                Approved refunds are credited directly to your carrier accounts, following their own
                processes.
              </p>
            </div>

            <div className="card p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="rounded-lg bg-amber-50 p-2">
                  <Percent className="h-4 w-4 text-amber-600" />
                </div>
                <p className="text-sm font-semibold text-gray-900">
                  We Take a Percentage Only If We Win
                </p>
              </div>
              <p className="text-sm text-gray-600">
                Simple contingency pricing. No recovery = no fee. You keep full control of your
                carrier accounts at all times.
              </p>
            </div>
          </div>
        </section>

        {/* Stats / reporting */}
        <section aria-labelledby="reporting-title">
          <div className="mb-3 flex items-baseline justify-between">
            <div>
              <h2
                id="reporting-title"
                className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
              >
                Refund Recovery Reports
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Dashboards that show refunds we’ve recovered for you — not direct carrier API
                integrations or autonomous claim filing.
              </p>
            </div>
          </div>
          <StatsCards />
        </section>

        {/* Main Content Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <TrackingForm />
            <BatchUpload />
            <CommissionCalculator />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <ClaimsList />
          </div>
        </div>

        {/* Pricing */}
        <section aria-labelledby="pricing-title" className="mt-12">
          <h2
            id="pricing-title"
            className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
          >
            Simple, Performance-Based Pricing
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-gray-600">
            We operate purely on contingency. If we don’t recover refunds from your carriers, you
            don’t pay us a penny.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-900">20% of recovered refunds</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li>• No setup fees</li>
              <li>• No monthly subscription</li>
              <li>• No recovery, no charge</li>
            </ul>
            <button className="btn-secondary mt-4">Start with a Free Refund Review</button>
          </div>
        </section>

        {/* Legal / trust disclaimer */}
        <section className="mt-10 border-t border-gray-200 pt-4">
          <p className="max-w-3xl text-xs text-gray-500">
            FreightAudit operates using customer-provided shipment records and publicly available
            carrier processes. Refund eligibility and issuance are determined solely by the carrier.
            Our dashboards provide transparency into refunds we’ve recovered for you and their
            status over time.
          </p>
        </section>
      </main>
    </div>
  );
}

