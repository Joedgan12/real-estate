'use client';

import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type UserType = 'buyer' | 'landlord' | 'agent' | 'renter' | 'service_provider' | '';

const USER_TYPES = [
  {
    id: 'buyer',
    name: 'Buyer',
    icon: 'apartment',
    description: 'Looking to purchase properties',
  },
  {
    id: 'landlord',
    name: 'Landlord',
    icon: 'home',
    description: 'Managing rental properties',
  },
  {
    id: 'agent',
    name: 'Real Estate Agent',
    icon: 'person',
    description: 'Selling or leasing properties',
  },
  {
    id: 'renter',
    name: 'Renter',
    icon: 'key',
    description: 'Looking for rental properties',
  },
  {
    id: 'service_provider',
    name: 'Service Provider',
    icon: 'handyman',
    description: 'Offering maintenance/construction services',
  },
];

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState<'type' | 'details'>('type');
  const [userType, setUserType] = useState<UserType>('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleTypeSelection = (type: UserType) => {
    setUserType(type);
    setError('');
  };

  const handleProceed = () => {
    if (!userType) {
      setError('Please select a user type');
      return;
    }
    setStep('details');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Validate form
      if (!firstName || !lastName || !email || !password || !confirmPassword) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address');
        setIsLoading(false);
        return;
      }

      if (password.length < 8) {
        setError('Password must be at least 8 characters');
        setIsLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }

      if (!agreeToTerms) {
        setError('Please agree to the terms and conditions');
        setIsLoading(false);
        return;
      }

      // Simulate signup
      await signup(email, password);

      // Redirect to dashboard chooser
      router.push('/');
    } catch (err) {
      setError('Signup failed. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-surface to-secondary/10 flex items-center justify-center px-4 py-12">
      {/* Back Button */}
      <div className="absolute top-8 left-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:underline font-semibold"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>
      </div>

      <div className="w-full max-w-md">
        {/* Logo / Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary text-4xl">real_estate_agent</span>
          </div>
          <h1 className="text-3xl font-headline text-on-surface mb-2">Join KROS</h1>
          <p className="text-on-surface-variant">
            {step === 'type' ? 'Choose how you want to use KROS' : 'Create your account'}
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-surface-container rounded-2xl shadow-xl p-8 border border-outline/30">
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-error/20 border border-error rounded-2xl">
              <p className="text-error text-sm font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-base">error</span>
                {error}
              </p>
            </div>
          )}

          {step === 'type' ? (
            <>
              {/* User Type Selection */}
              <div className="space-y-3 mb-6">
                {USER_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleTypeSelection(type.id as UserType)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left flex items-start gap-4 ${
                      userType === type.id
                        ? 'border-primary bg-primary/10'
                        : 'border-outline hover:border-primary/50 bg-surface'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-2xl flex-shrink-0 mt-1 ${
                        userType === type.id ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {type.icon}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-on-surface">{type.name}</h3>
                      <p className="text-sm text-on-surface-variant">{type.description}</p>
                    </div>
                    {userType === type.id && (
                      <span className="material-symbols-outlined text-primary flex-shrink-0">verified</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Proceed Button */}
              <button
                onClick={handleProceed}
                disabled={!userType}
                className="w-full bg-primary text-on-primary py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Continue
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </>
          ) : (
            <>
              {/* Back Button */}
              <button
                type="button"
                onClick={() => setStep('type')}
                className="mb-6 flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                <span className="material-symbols-outlined text-base">arrow_back</span>
                Back
              </button>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-on-surface mb-1">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="John"
                      className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      disabled={isLoading}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-on-surface mb-1">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-on-surface mb-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-2xl border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    disabled={isLoading}
                  />
                </div>

                {/* Phone Input */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-on-surface mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+254712345678"
                    className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    disabled={isLoading}
                  />
                </div>

                {/* Password Input */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-on-surface mb-1">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    disabled={isLoading}
                  />
                  <p className="mt-1 text-xs text-on-surface-variant">At least 8 characters</p>
                </div>

                {/* Confirm Password Input */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-on-surface mb-1">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    disabled={isLoading}
                  />
                </div>

                {/* Terms & Conditions */}
                <label className="flex items-start gap-3 cursor-pointer mt-4">
                  <input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="w-5 h-5 rounded border-outline mt-1"
                    disabled={isLoading}
                  />
                  <span className="text-sm text-on-surface-variant">
                    I agree to the{' '}
                    <button type="button" className="text-primary hover:underline font-semibold">
                      Terms and Conditions
                    </button>{' '}
                    and{' '}
                    <button type="button" className="text-primary hover:underline font-semibold">
                      Privacy Policy
                    </button>
                  </span>
                </label>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-on-primary py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
                >
                  {isLoading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">refresh</span>
                      Creating account...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined">person_add</span>
                      Create Account
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {/* Sign In Link */}
          <div className="mt-8 text-center border-t border-outline pt-6">
            <p className="text-on-surface-variant mb-2">Already have an account?</p>
            <Link href="/login" className="text-primary font-semibold hover:underline flex items-center justify-center gap-2">
              Sign in
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
