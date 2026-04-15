'use client';

import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Navbar,
  HeroSection,
  InstitutionalPillars,
  PortfolioPreview,
  ArchitecturalSection,
  CTASection,
  Footer,
} from '@/components';

export default function Home() {
  const { user } = useAuth();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return null;
  }

  // If user is authenticated, show dashboard options
  if (user) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-20 bg-surface">
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-headline text-primary mb-4">Welcome, {user.email.split('@')[0]}!</h1>
              <p className="text-on-surface-variant text-lg">Choose your next action</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Buyer */}
              <Link href="/dashboard/buyer" className="group">
                <div className="bg-surface-container rounded-3xl p-8 hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-all">
                    <span className="material-symbols-outlined text-primary text-2xl">domain</span>
                  </div>
                  <h2 className="text-xl font-headline text-on-surface mb-2 group-hover:text-primary transition-colors">
                    Buyer Dashboard
                  </h2>
                  <p className="text-on-surface-variant mb-4">Search for properties, make offers, and track investments</p>
                  <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:underline">
                    Go to Dashboard
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </Link>

              {/* Landlord */}
              <Link href="/dashboard/landlord" className="group">
                <div className="bg-surface-container rounded-3xl p-8 hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-all">
                    <span className="material-symbols-outlined text-primary text-2xl">business</span>
                  </div>
                  <h2 className="text-xl font-headline text-on-surface mb-2 group-hover:text-primary transition-colors">
                    Landlord Dashboard
                  </h2>
                  <p className="text-on-surface-variant mb-4">Manage properties, collect rent, and screen tenants</p>
                  <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:underline">
                    Go to Dashboard
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </Link>

              {/* Agent */}
              <Link href="/dashboard/agent" className="group">
                <div className="bg-surface-container rounded-3xl p-8 hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-all">
                    <span className="material-symbols-outlined text-primary text-2xl">license</span>
                  </div>
                  <h2 className="text-xl font-headline text-on-surface mb-2 group-hover:text-primary transition-colors">
                    Agent Portal
                  </h2>
                  <p className="text-on-surface-variant mb-4">Manage listings, leads, and close deals faster</p>
                  <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:underline">
                    Go to Portal
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </Link>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <Link href="/properties" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">travel_explore</span>
                Search Properties
              </Link>
              <Link href="/calculator" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">functions</span>
                Calculate Affordability
              </Link>
              <Link href="/verification" className="text-primary hover:underline font-semibold flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">verified</span>
                Verify Property
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // If not authenticated, show landing page
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <HeroSection />
        <InstitutionalPillars />
        <PortfolioPreview />
        <ArchitecturalSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
