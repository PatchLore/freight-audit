'use client';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-4">
          <a href="/privacy" className="hover:text-gray-700">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-gray-700">
            Terms of Service
          </a>
          <a href="/cookies" className="hover:text-gray-700">
            Cookie Policy
          </a>
        </div>
        <p className="max-w-xl text-[11px] text-gray-500">
          FreightAudit is an independent service not affiliated with UPS, FedEx, DHL, Royal Mail, or
          other carriers. All trademarks belong to their respective owners.
        </p>
        <p className="text-[11px] text-gray-500">
          FreightAudit Ltd [Your address] ·{' '}
          <a href="mailto:hello@freightaudit.example" className="underline hover:text-gray-700">
            hello@freightaudit.example
          </a>
        </p>
      </div>
    </footer>
  );
}


