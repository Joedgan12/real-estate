'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function VerificationPage() {
  const router = useRouter();
  const [propertyId, setPropertyId] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const properties = [
    {
      id: '1',
      title: 'Lavington Apartment',
      location: 'Lavington, Nairobi',
      price: 16500000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8Pkzazx5qk_LmEm1hu3EzC8OG',
    },
    {
      id: '2',
      title: 'Westlands Suite',
      location: 'Westlands, Nairobi',
      price: 24000000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMRpQ8iad5sHHKG6c8VCgk8xl2CP',
    },
    {
      id: '3',
      title: 'Karen Villa',
      location: 'Karen, Nairobi',
      price: 45000000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAg0QplJMxbG2zOK6vuqnnNbtlmkfRB',
    },
  ];

  const handleVerifyProperty = (id: string) => {
    router.push(`/verification/${id}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (propertyId.trim()) {
      router.push(`/verification/${propertyId.trim()}`);
    }
  };

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline mb-4"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>
          <h1 className="text-4xl font-headline text-primary mb-4">Property Verification</h1>
          <p className="text-on-surface-variant text-lg">
            Verify property titles, check for disputes, and ensure safe transactions
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-surface-container rounded-3xl p-8 mb-12 border border-outline">
          <h2 className="text-2xl font-headline text-on-surface mb-6">Find Your Property</h2>
          <form onSubmit={handleSearch} className="flex gap-4 mb-6">
            <input
              type="text"
              placeholder="Enter property ID, title number, or title deed number..."
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="flex-1 px-4 py-3 bg-surface border border-outline rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
            />
            <button
              type="submit"
              disabled={!propertyId.trim()}
              className="px-6 py-3 bg-primary text-on-primary rounded-2xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <span className="material-symbols-outlined">search</span>
              Verify Property
            </button>
          </form>
          <p className="text-sm text-on-surface-variant">
            Example: LR/3000/0001 or enter your property ID to get started
          </p>
        </div>

        {/* Recent Properties for Quick Access */}
        <div className="mb-12">
          <h2 className="text-2xl font-headline text-on-surface mb-6">Verify a Sample Property</h2>
          <p className="text-on-surface-variant mb-8">
            Try verifying one of these properties to see a complete verification report
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <button
                key={property.id}
                onClick={() => handleVerifyProperty(property.id)}
                className="bg-surface-container rounded-3xl overflow-hidden hover:shadow-lg transition-all text-left border border-outline hover:border-primary/50 group"
              >
                {/* Image */}
                <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                    {property.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-4 flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">location_on</span>
                    {property.location}
                  </p>
                  <p className="text-sm text-primary font-bold mb-6">
                    KSh {property.price.toLocaleString()}
                  </p>

                  {/* Verify Button */}
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    <span>Verify This Property</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Info Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* What We Check */}
          <div className="bg-surface-container rounded-3xl p-8 border border-outline">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">task_alt</span>
              <h3 className="text-lg font-semibold text-on-surface">What We Verify</h3>
            </div>
            <ul className="space-y-3 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-base flex-shrink-0 mt-0.5">verified</span>
                <span>Title authenticity & registration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-base flex-shrink-0 mt-0.5">verified</span>
                <span>Caveats and encumbrances</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-base flex-shrink-0 mt-0.5">verified</span>
                <span>Historical disputes & litigation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-base flex-shrink-0 mt-0.5">verified</span>
                <span>Seller identity verification</span>
              </li>
            </ul>
          </div>

          {/* Why It Matters */}
          <div className="bg-surface-container rounded-3xl p-8 border border-outline">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">shield</span>
              <h3 className="text-lg font-semibold text-on-surface">Why It Matters</h3>
            </div>
            <p className="text-on-surface-variant text-sm mb-4">
              Property fraud affects thousands of buyers annually. Our verification service protects you by:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>✓ Preventing fraudulent transactions</li>
              <li>✓ Identifying hidden liabilities</li>
              <li>✓ Ensuring clear title ownership</li>
              <li>✓ Accelerating transaction closure</li>
            </ul>
          </div>

          {/* How It Works */}
          <div className="bg-surface-container rounded-3xl p-8 border border-outline">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">info</span>
              <h3 className="text-lg font-semibold text-on-surface">How It Works</h3>
            </div>
            <ol className="space-y-3 text-on-surface-variant text-sm">
              <li className="flex gap-3">
                <span className="font-bold text-primary">1.</span>
                <span>Enter property ID or title number</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">2.</span>
                <span>We cross-check with registry</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">3.</span>
                <span>Review verification report</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">4.</span>
                <span>Download and share securely</span>
              </li>
            </ol>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-12 border border-primary/20 text-center">
          <h2 className="text-3xl font-headline text-primary mb-4">Ready to Verify Your Property?</h2>
          <p className="text-on-surface-variant mb-8 max-w-2xl mx-auto">
            Get a comprehensive verification report in minutes. Our system cross-references with official land registries
            to ensure complete accuracy.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => {
                const searchBox = document.querySelector('input[type="text"]');
                if (searchBox) (searchBox as HTMLInputElement).focus();
              }}
              className="px-8 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Start Verification
            </button>
            <Link
              href="/properties"
              className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
