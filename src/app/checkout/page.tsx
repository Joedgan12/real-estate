'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface CheckoutItem {
  type: 'deposit' | 'full' | 'service';
  title: string;
  amount: number;
  description: string;
}

interface PaymentStep {
  id: number;
  title: string;
  icon: string;
  status: 'completed' | 'current' | 'pending';
}

export default function CheckoutPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('mpesa');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock checkout data
  const checkoutItem: CheckoutItem = {
    type: 'deposit',
    title: 'Lavington Garden Penthouse - Down Payment',
    amount: 16000000,
    description: '20% down payment on 80M offer',
  };

  const paymentMethods = [
    {
      id: 'mpesa',
      name: 'M-Pesa',
      icon: 'phone_android',
      description: 'Pay via M-Pesa',
      number: '0712345678',
      available: true,
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: 'account_balance',
      description: 'Direct bank account transfer',
      account: 'KCB Bank - Acc. ending 1234',
      available: true,
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: 'credit_card',
      description: 'Visa, Mastercard, or Amex',
      available: true,
    },
  ];

  const paymentSteps: PaymentStep[] = [
    {
      id: 1,
      title: 'Review Details',
      icon: 'receipt_long',
      status: currentStep >= 1 ? (currentStep === 1 ? 'current' : 'completed') : 'pending',
    },
    {
      id: 2,
      title: 'Select Payment',
      icon: 'credit_card',
      status: currentStep >= 2 ? (currentStep === 2 ? 'current' : 'completed') : 'pending',
    },
    {
      id: 3,
      title: 'Confirm & Pay',
      icon: 'task_alt',
      status: currentStep >= 3 ? (currentStep === 3 ? 'current' : 'completed') : 'pending',
    },
    {
      id: 4,
      title: 'Complete',
      icon: 'done_all',
      status: currentStep >= 4 ? 'completed' : 'pending',
    },
  ];

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      setCurrentStep(4);
    }, 2000);
  };

  const getPaymentMethodDetails = () => {
    const method = paymentMethods.find((m) => m.id === selectedPaymentMethod);
    return method;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (showSuccess) {
    return (
      <main className="min-h-screen bg-surface pt-24 pb-12 flex items-center justify-center">
        <div className="max-w-md w-full px-4">
          <div className="bg-surface-container rounded-[2rem] border border-emerald-200 p-12 text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-5xl text-emerald-600">task_alt</span>
            </div>

            {/* Success Message */}
            <h1 className="text-3xl font-headline text-on-surface mb-2">Payment Successful!</h1>
            <p className="text-on-surface-variant text-lg mb-6">
              Your down payment of {formatCurrency(checkoutItem.amount)} has been received.
            </p>

            {/* Transaction Details */}
            <div className="bg-surface rounded-lg p-6 mb-6 text-left">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-outline">
                  <span className="text-on-surface-variant">Transaction ID</span>
                  <span className="font-mono text-on-surface font-semibold">TXN-1705752890</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-outline">
                  <span className="text-on-surface-variant">Amount</span>
                  <span className="text-primary font-bold">{formatCurrency(checkoutItem.amount)}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-outline">
                  <span className="text-on-surface-variant">Method</span>
                  <span className="text-on-surface font-semibold">
                    {getPaymentMethodDetails()?.name}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">Timestamp</span>
                  <span className="text-on-surface font-semibold">
                    {new Date().toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 mb-6 text-left">
              <p className="font-semibold text-on-surface mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                Next Steps
              </p>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-base text-primary mt-0.5">
                    mail
                  </span>
                  <span>You will receive a confirmation email shortly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-base text-primary mt-0.5">
                    assignment
                  </span>
                  <span>A title search will be initiated immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-base text-primary mt-0.5">
                    notifications_active
                  </span>
                  <span>You'll be notified on verification completion</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                className="w-full px-6 py-3 bg-primary text-on-primary rounded-2xl font-semibold hover:shadow-lg transition-all text-center"
              >
                Back to Dashboard
              </Link>
              <button className="w-full px-6 py-3 border border-outline text-on-surface rounded-lg font-semibold hover:bg-surface transition-colors">
                Download Receipt
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="min-h-screen bg-surface pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="mb-12 flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-primary hover:underline"
            >
              <span className="material-symbols-outlined">arrow_back_ios_new</span>
              Back
            </button>
          </div>
          {/* Title Section */}
          <div className="mb-12">
            <h1 className="text-4xl font-headline text-on-surface mb-2">Complete Payment</h1>
            <p className="text-on-surface-variant text-lg">Secure checkout for your property investment</p>
          </div>

          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              {paymentSteps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-1">
                  {/* Step Circle */}
                  <button
                    onClick={() => step.status !== 'pending' && setCurrentStep(step.id)}
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center font-semibold flex-shrink-0 transition-all ${
                      step.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : step.status === 'current'
                          ? 'bg-primary text-on-primary shadow-lg'
                          : 'bg-outline/20 text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined">{step.icon}</span>
                  </button>

                  {/* Connector Line */}
                  {index < paymentSteps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 transition-all ${
                        step.status === 'completed' ? 'bg-emerald-100' : 'bg-outline/20'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Step Labels */}
            <div className="grid grid-cols-4 gap-2">
              {paymentSteps.map((step) => (
                <div key={step.id} className="text-center">
                  <p className="text-xs font-semibold text-on-surface uppercase">{step.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Step 1: Review Details */}
              {currentStep === 1 && (
                <div className="bg-surface-container rounded-lg border border-outline p-8">
                  <h2 className="text-2xl font-headline text-on-surface mb-6">Review Order Details</h2>

                  {/* Order Summary */}
                  <div className="space-y-6">
                    {/* Property Info */}
                    <div className="p-4 bg-surface rounded-lg border border-outline">
                      <p className="text-sm text-on-surface-variant font-semibold uppercase mb-2">Property</p>
                      <p className="text-lg font-semibold text-on-surface mb-2">
                        {checkoutItem.title}
                      </p>
                      <p className="text-on-surface-variant text-sm">{checkoutItem.description}</p>
                    </div>

                    {/* Amount Breakdown */}
                    <div className="p-4 bg-surface rounded-lg border border-outline space-y-3">
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Down Payment (20%)</span>
                        <span className="font-semibold text-on-surface">
                          {formatCurrency(checkoutItem.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-outline pt-3">
                        <span className="font-semibold text-on-surface">Total Amount</span>
                        <span className="text-xl font-bold text-primary">
                          {formatCurrency(checkoutItem.amount)}
                        </span>
                      </div>
                    </div>

                    {/* Security Features */}
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <p className="font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                        <span className="material-symbols-outlined">shield</span>
                        Your Payment is Secure
                      </p>
                      <ul className="space-y-2 text-sm text-emerald-600">
                        <li className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-base">verified</span>
                          256-bit SSL encryption
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-base">verified</span>
                          PCI DSS compliant
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-base">verified</span>
                          KROS fraud protection
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Proceed Button */}
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="w-full mt-8 px-6 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Proceed to Payment
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              )}

              {/* Step 2: Select Payment Method */}
              {currentStep === 2 && (
                <div className="bg-surface-container rounded-lg border border-outline p-8">
                  <h2 className="text-2xl font-headline text-on-surface mb-6">Select Payment Method</h2>

                  <div className="space-y-4 mb-8">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.id}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedPaymentMethod === method.id
                            ? 'border-primary bg-primary/5'
                            : 'border-outline hover:border-primary/50 bg-surface'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <input
                            type="radio"
                            name="payment-method"
                            value={method.id}
                            checked={selectedPaymentMethod === method.id}
                            onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                            className="w-5 h-5 mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="material-symbols-outlined text-primary">
                                {method.icon}
                              </span>
                              <p className="font-semibold text-on-surface">{method.name}</p>
                            </div>
                            <p className="text-sm text-on-surface-variant mb-2">
                              {method.description}
                            </p>
                            <p className="text-xs text-on-surface-variant font-mono">
                              {method.number || method.account}
                            </p>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 px-6 py-3 border border-outline text-on-surface rounded-lg font-semibold hover:bg-surface transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="flex-1 px-6 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Confirm & Pay */}
              {currentStep === 3 && (
                <div className="bg-surface-container rounded-lg border border-outline p-8">
                  <h2 className="text-2xl font-headline text-on-surface mb-6">Confirm & Complete Payment</h2>

                  {/* Order Summary */}
                  <div className="p-4 bg-surface rounded-lg border border-outline mb-6 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Amount</span>
                      <span className="font-semibold text-on-surface">
                        {formatCurrency(checkoutItem.amount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Payment Method</span>
                      <span className="font-semibold text-on-surface">
                        {getPaymentMethodDetails()?.name}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-outline pt-3">
                      <span className="font-semibold text-on-surface">Total</span>
                      <span className="text-xl font-bold text-primary">
                        {formatCurrency(checkoutItem.amount)}
                      </span>
                    </div>
                  </div>

                  {/* Terms & Conditions */}
                  <label className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg mb-6 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 mt-1" required />
                    <span className="text-sm text-on-surface-variant">
                      I agree to KROS{' '}
                      <button className="text-primary hover:underline font-semibold">
                        Terms and Conditions
                      </button>{' '}
                      and{' '}
                      <button className="text-primary hover:underline font-semibold">
                        Privacy Policy
                      </button>
                    </span>
                  </label>

                  {/* Navigation */}
                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="flex-1 px-6 py-3 border border-outline text-on-surface rounded-lg font-semibold hover:bg-surface transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleProcessPayment}
                      disabled={isProcessing}
                      className="flex-1 px-6 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <span className="material-symbols-outlined animate-spin">
                            hourglass_bottom
                          </span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined">payment</span>
                          Complete Payment
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-surface-container rounded-lg border border-outline p-6 sticky top-28">
                <h3 className="text-lg font-headline text-on-surface mb-4">Order Summary</h3>

                <div className="space-y-4">
                  {/* Property Card */}
                  <div className="p-3 bg-surface rounded-lg border border-outline">
                    <p className="text-sm text-on-surface-variant mb-2">Property</p>
                    <p className="font-semibold text-on-surface text-sm break-words">
                      {checkoutItem.title}
                    </p>
                  </div>

                  {/* Amount Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">Subtotal</span>
                      <span className="text-on-surface font-semibold">
                        {formatCurrency(checkoutItem.amount)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">Fees</span>
                      <span className="text-green-600 font-semibold">Free</span>
                    </div>
                    <div className="flex justify-between border-t border-outline pt-2 mt-2">
                      <span className="font-semibold text-on-surface">Total</span>
                      <span className="text-lg font-bold text-primary">
                        {formatCurrency(checkoutItem.amount)}
                      </span>
                    </div>
                  </div>

                  {/* Support */}
                  <div className="mt-6 p-3 bg-primary/10 border border-primary/30 rounded-lg">
                    <p className="text-xs text-on-surface-variant mb-2">Need help?</p>
                    <button className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
                      <span className="material-symbols-outlined text-base">
                        contact_support
                      </span>
                      Contact Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
