import { Navigation } from '@/components/navigation';
import { StatsCards } from '@/components/stats-cards';
import { TrackingForm } from '@/components/tracking-form';
import { ClaimsList } from '@/components/claims-list';
import { CommissionCalculator } from '@/components/commission-calculator';
import { BatchUpload } from '@/components/batch-upload';
import { Upload, Search, FileCheck2, Wallet, ShieldCheck, Lock, Scale } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="mb-10 bg-white">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            We Recover Late Delivery Shipping Refunds — You Don’t Lift a Finger
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-gray-600">
            FreightAudit reviews your shipment records, files eligible claims, and returns lost
            shipping fees. No software setup. No upfront cost. We only earn a percentage of refunds
            we recover for you.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#estimate" className="btn-primary">
              Get Free Refund Estimate
            </a>
            <a href="#process" className="btn-secondary">
              See Our Process
            </a>
          </div>
        </div>

        {/* Trust & credibility */}
        <section
          aria-labelledby="trusted-by-title"
          className="mb-10 rounded-3xl bg-[#f8f9fa] px-4 py-8 sm:px-6 lg:px-8"
        >
          <h2
            id="trusted-by-title"
            className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
          >
            Trusted by Small Shippers
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Human-led refund recovery built for e-commerce brands and growing retailers.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="card p-4">
              <p className="text-sm text-gray-700">
                “Recovered £340 in our first month. Didn&apos;t even know we were owed this money.”
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                — Sarah K., E-commerce Director
              </p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-gray-700">
                “Finally someone who just does the work without charging upfront. Refreshing.”
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                — Mike T., Operations Manager
              </p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-gray-700">
                “Took 10 minutes to send our CSV. They handled everything else.”
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                — Jennifer L., Small Business Owner
              </p>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-gray-600">
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 shadow-sm">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5 text-green-600" />
              No Upfront Fees
            </span>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 shadow-sm">
              <Lock className="mr-1.5 h-3.5 w-3.5 text-blue-600" />
              You Keep 100% Carrier Control
            </span>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 shadow-sm">
              <Scale className="mr-1.5 h-3.5 w-3.5 text-slate-600" />
              GDPR Compliant
            </span>
          </div>

          {/* As featured in */}
          <div className="mt-8 border-t border-gray-200 pt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              As Featured In
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-gray-400 sm:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex h-10 items-center justify-center rounded-lg border border-dashed border-gray-200 bg-white/60"
                >
                  Publication {i}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="process" aria-labelledby="how-it-works-title" className="mb-10 bg-white">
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
                  <Upload className="h-4 w-4 text-blue-600" />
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
                  <Search className="h-4 w-4 text-emerald-600" />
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
                  <FileCheck2 className="h-4 w-4 text-indigo-600" />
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
                  <Wallet className="h-4 w-4 text-amber-600" />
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
        <section aria-labelledby="reporting-title" className="rounded-3xl bg-[#f8f9fa] px-4 py-6 sm:px-6 lg:px-8">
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
            <section id="estimate">
              <TrackingForm />
            </section>
            <BatchUpload />
            <CommissionCalculator />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <ClaimsList />
          </div>
        </div>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mt-12 bg-white">
          <h2
            id="faq-title"
            className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
          >
            Common Questions
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-gray-900">
                Will this affect my carrier relationship?
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                No. We use standard carrier claim processes you could access yourself. We simply do
                the manual work of identifying late deliveries and filing the paperwork.
              </p>
            </div>
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-gray-900">What if a claim is denied?</h3>
              <p className="mt-2 text-sm text-gray-600">
                You pay nothing. Our 20% fee only applies to successfully recovered refunds.
              </p>
            </div>
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-gray-900">
                How do I know claims were actually filed?
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                You receive monthly reports detailing every claim. Credits appear directly on your
                carrier invoices — you verify them yourself.
              </p>
            </div>
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-gray-900">What data do you need from me?</h3>
              <p className="mt-2 text-sm text-gray-600">
                Just CSV exports or reports you already have: tracking numbers, delivery dates,
                shipment details. No system integration required.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section aria-labelledby="pricing-title" className="mt-12 rounded-3xl bg-[#f8f9fa] px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-wide text-blue-700">
            Simple, transparent pricing
          </p>
          <h2
            id="pricing-title"
            className="mt-1 text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
          >
            Simple, Performance-Based Pricing
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-gray-600">
            We operate purely on contingency. If we don’t recover refunds from your carriers, you
            don’t pay us a penny.
          </p>
          <div className="mt-4 rounded-2xl border-2 border-blue-600/70 bg-white p-5 shadow-md">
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

