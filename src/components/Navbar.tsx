'use client';

import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    router.push('/');
  };

  if (!isHydrated) return null;

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline">
      <div className="flex justify-between items-center h-20 px-6 md:px-8 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary font-headline flex items-center gap-2">
          <span className="material-symbols-outlined">real_estate_agent</span>
          KROS
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/properties" className="text-on-surface hover:text-primary transition-colors font-semibold">
            Discover
          </Link>
          <Link href="/calculator" className="text-on-surface hover:text-primary transition-colors font-semibold">
            Calculator
          </Link>
          <Link href="/verification" className="text-on-surface hover:text-primary transition-colors font-semibold">
            Verify
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Dashboard Link */}
              <Link
                href="/"
                className="hidden sm:flex items-center gap-2 text-on-surface hover:text-primary transition-colors font-semibold"
              >
                <span className="material-symbols-outlined">dashboard</span>
                <span className="hidden md:inline">Dashboard</span>
              </Link>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-semibold">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-surface-container rounded-lg shadow-lg border border-outline overflow-hidden z-10">
                    <div className="px-4 py-3 border-b border-outline/50">
                      <p className="text-sm font-semibold text-on-surface">{user.email}</p>
                      <p className="text-xs text-on-surface-variant mt-1">Demo Account</p>
                    </div>

                    <Link
                      href="/dashboard/buyer"
                      onClick={() => setIsDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">domain</span>
                      Buyer Dashboard
                    </Link>

                    <Link
                      href="/dashboard/landlord"
                      onClick={() => setIsDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">business</span>
                      Landlord Dashboard
                    </Link>

                    <Link
                      href="/dashboard/agent"
                      onClick={() => setIsDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">license</span>
                      Agent Portal
                    </Link>

                    <Link
                      href="/settings"
                      onClick={() => setIsDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">settings</span>
                      Settings
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors border-t border-outline/50 flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">logout</span>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Login / Signup Buttons */}
              <Link
                href="/login"
                className="hidden sm:block px-4 py-2 text-on-surface font-semibold hover:text-primary transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">person_add</span>
                <span className="hidden sm:inline">Sign Up</span>
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-on-surface hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-outline bg-surface-container">
          <div className="px-4 py-3 space-y-2">
            <Link
              href="/properties"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 text-on-surface hover:bg-primary/10 rounded-lg"
            >
              Discover Properties
            </Link>
            <Link
              href="/calculator"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 text-on-surface hover:bg-primary/10 rounded-lg"
            >
              Financial Calculator
            </Link>
            <Link
              href="/verification"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 text-on-surface hover:bg-primary/10 rounded-lg"
            >
              Property Verification
            </Link>
            {!user && (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-2 text-on-surface hover:bg-primary/10 rounded-lg"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
