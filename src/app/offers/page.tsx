'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function OffersPage() {
  const [showMakeOffer, setShowMakeOffer] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    propertyId: '',
    offerPrice: '',
    downPayment: '',
    closingDate: '',
    nextSteps: 'Get pre-approved',
    attachments: [] as File[],
  });

  const properties = [
    {
      id: 1,
      name: 'Lavington Garden Penthouse',
      askingPrice: 85000000,
      beds: 3,
      baths: 3,
      image: '🏢',
    },
    {
      id: 2,
      name: 'Karen Estate View',
      askingPrice: 65000000,
      beds: 2,
      baths: 2,
      image: '🏠',
    },
    {
      id: 3,
      name: 'Runda Luxury Apartment',
      askingPrice: 120000000,
      beds: 4,
      baths: 3,
      image: '🏗️',
    },
  ];

  const myOffers = [
    {
      id: 1,
      property: 'Lavington Garden Penthouse',
      askingPrice: 85000000,
      myOffer: 80000000,
      status: 'pending',
      madeDate: '2024-01-20',
      responseDeadline: '2024-01-27',
      notes: 'Flexible on closing date',
    },
    {
      id: 2,
      property: 'Karen Estate View',
      askingPrice: 65000000,
      myOffer: 63000000,
      status: 'accepted',
      madeDate: '2024-01-15',
      responseDeadline: '2024-01-22',
      notes: 'Deal in progress - inspections scheduled',
    },
    {
      id: 3,
      property: 'Runda Luxury Apartment',
      askingPrice: 120000000,
      myOffer: 115000000,
      status: 'countered',
      madeDate: '2024-01-10',
      counterOffer: 118000000,
      responseDeadline: '2024-01-25',
      notes: 'Seller counter at 118M',
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle offer submission
    setShowMakeOffer(false);
    setFormData({
      propertyId: '',
      offerPrice: '',
      downPayment: '',
      closingDate: '',
      nextSteps: 'Get pre-approved',
      attachments: [],
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-emerald-100 text-emerald-700 border-emerald-300';
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'countered':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'check_circle';
      case 'pending':
        return 'schedule';
      case 'countered':
        return 'reply';
      case 'rejected':
        return 'cancel';
      default:
        return 'help';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <>
      <main className="min-h-screen bg-surface pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-headline text-on-surface mb-2">Make an Offer</h1>
              <p className="text-on-surface-variant text-lg">Browse properties and submit your offers</p>
            </div>
            <button
              onClick={() => setShowMakeOffer(!showMakeOffer)}
              className="px-6 py-3 bg-primary text-on-primary rounded-2xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined">add</span>
              {showMakeOffer ? 'Close Form' : 'New Offer'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Make Offer Form */}
              {showMakeOffer && (
                <div className="bg-surface-container rounded-2xl border border-outline p-8">
                  <h2 className="text-2xl font-headline text-on-surface mb-6">Submit New Offer</h2>

                  <form onSubmit={handleSubmitOffer} className="space-y-6">
                    {/* Property Selection */}
                    <div>
                      <label htmlFor="propertyId" className="block text-sm font-semibold text-on-surface mb-2">
                        Select Property
                      </label>
                      <select
                        id="propertyId"
                        name="propertyId"
                        value={formData.propertyId}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      >
                        <option value="">Choose a property...</option>
                        {properties.map((prop) => (
                          <option key={prop.id} value={prop.id}>
                            {prop.name} - {formatCurrency(prop.askingPrice)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Offer Price */}
                      <div>
                        <label htmlFor="offerPrice" className="block text-sm font-semibold text-on-surface mb-2">
                          Your Offer Price
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-on-surface-variant font-semibold">₦</span>
                          <input
                            id="offerPrice"
                            type="number"
                            name="offerPrice"
                            value={formData.offerPrice}
                            onChange={handleInputChange}
                            placeholder="0"
                            required
                            className="w-full pl-8 pr-4 py-3 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Down Payment */}
                      <div>
                        <label htmlFor="downPayment" className="block text-sm font-semibold text-on-surface mb-2">
                          Down Payment
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-on-surface-variant font-semibold">₦</span>
                          <input
                            id="downPayment"
                            type="number"
                            name="downPayment"
                            value={formData.downPayment}
                            onChange={handleInputChange}
                            placeholder="0"
                            required
                            className="w-full pl-8 pr-4 py-3 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Closing Date */}
                    <div>
                      <label htmlFor="closingDate" className="block text-sm font-semibold text-on-surface mb-2">
                        Proposed Closing Date
                      </label>
                      <input
                        id="closingDate"
                        type="date"
                        name="closingDate"
                        value={formData.closingDate}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>

                    {/* Next Steps */}
                    <div>
                      <label htmlFor="nextSteps" className="block text-sm font-semibold text-on-surface mb-2">
                        Next Steps
                      </label>
                      <select
                        id="nextSteps"
                        name="nextSteps"
                        value={formData.nextSteps}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      >
                        <option>Get pre-approved</option>
                        <option>Schedule inspection</option>
                        <option>Request appraisal</option>
                        <option>Finalize mortgage</option>
                      </select>
                    </div>

                    {/* Offer Notes */}
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        placeholder="Add any special conditions or notes..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>

                    {/* Terms Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5 rounded border-outline mt-1" required />
                      <span className="text-sm text-on-surface-variant">
                        I confirm that I'm ready to proceed with this offer and have reviewed the terms and conditions
                      </span>
                    </label>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined">send</span>
                      Submit Offer
                    </button>
                  </form>
                </div>
              )}

              {/* My Offers */}
              <div>
                <h2 className="text-2xl font-headline text-on-surface mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined">receipt</span>
                  My Offers ({myOffers.length})
                </h2>

                <div className="space-y-4">
                  {myOffers.map((offer) => (
                    <div
                      key={offer.id}
                      className="bg-surface-container rounded-lg border border-outline p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-on-surface">{offer.property}</h3>
                          <p className="text-on-surface-variant text-sm">
                            Asking: {formatCurrency(offer.askingPrice)} • My Offer: {formatCurrency(offer.myOffer)}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold border flex items-center gap-2 whitespace-nowrap ${getStatusColor(
                            offer.status
                          )}`}
                        >
                          <span className="material-symbols-outlined text-base">{getStatusIcon(offer.status)}</span>
                          {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                        </span>
                      </div>

                      {/* Status Details */}
                      {offer.status === 'countered' && (
                        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm font-semibold text-blue-700 mb-1">Counter Offer Received</p>
                          <p className="text-blue-600 font-bold">{formatCurrency(offer.counterOffer || 0)}</p>
                        </div>
                      )}

                      {offer.notes && (
                        <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                          <p className="text-sm text-amber-700">
                            <strong>Notes:</strong> {offer.notes}
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-outline">
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Made</p>
                          <p className="text-on-surface font-semibold text-sm">
                            {new Date(offer.madeDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Response By</p>
                          <p className="text-on-surface font-semibold text-sm">
                            {new Date(offer.responseDeadline).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Discount</p>
                          <p className="text-primary font-bold text-sm">
                            {Math.round(((offer.askingPrice - offer.myOffer) / offer.askingPrice) * 100)}%
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {offer.status === 'pending' && (
                          <>
                            <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                              <span className="material-symbols-outlined text-base">message</span>
                              Message Seller
                            </button>
                            <button className="flex-1 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm">
                              Withdraw
                            </button>
                          </>
                        )}
                        {offer.status === 'accepted' && (
                          <>
                            <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                              <span className="material-symbols-outlined text-base">assignment_ind</span>
                              Next Steps
                            </button>
                            <button className="flex-1 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm">
                              Schedule Inspection
                            </button>
                          </>
                        )}
                        {offer.status === 'countered' && (
                          <>
                            <button className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                              <span className="material-symbols-outlined text-base">thumb_up</span>
                              Accept Counter
                            </button>
                            <button className="flex-1 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm">
                              Counter Again
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Available Properties Sidebar */}
            <div>
              <div className="bg-surface-container rounded-2xl border border-outline p-6 sticky top-28">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">domain</span>
                  Available Properties
                </h3>

                <div className="space-y-3">
                  {properties.map((prop) => (
                    <button
                      key={prop.id}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, propertyId: prop.id.toString() }));
                        setShowMakeOffer(true);
                      }}
                      className="w-full text-left p-4 border border-outline rounded-lg hover:bg-surface-bright transition-colors"
                    >
                      <div className="text-2xl mb-2">{prop.image}</div>
                      <p className="font-semibold text-on-surface text-sm">{prop.name}</p>
                      <p className="text-primary font-bold text-sm mt-1">{formatCurrency(prop.askingPrice)}</p>
                      <div className="flex gap-3 mt-2 text-xs text-on-surface-variant">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">bed</span>
                          {prop.beds}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">bathroom</span>
                          {prop.baths}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <Link
                  href="/properties"
                  className="w-full block mt-4 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-center text-sm flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-base">search</span>
                  Browse All Properties
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
