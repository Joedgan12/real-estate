'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function VerificationPage({ params }: { params: { propertyId: string } }) {
  const router = useRouter();
  const property = {
    id: params.propertyId,
    title: 'Lavington Apartment',
    titleNumber: 'LR/3000/0001',
    owner: 'John Mwangi',
    checks: [
      {
        name: 'Title Verification',
        status: 'verified',
        icon: 'description',
        details: 'Title number LR/3000/0001 verified with Ardhisasa',
        matchScore: 0.98,
      },
      {
        name: 'Caveats Check',
        status: 'verified',
        icon: 'assignment_turned_in',
        details: 'No caveats or encumbrances found',
      },
      {
        name: 'NLC Historical Disputes',
        status: 'verified',
        icon: 'gavel',
        details: 'Property not flagged in historical injustice database',
      },
      {
        name: 'Seller Identity',
        status: 'verified',
        icon: 'badge',
        details: 'Seller ID matched with title deed owner',
      },
      {
        name: 'Zoning Compliance',
        status: 'verified',
        icon: 'public',
        details: 'Property is in residential zone, compliant use',
      },
      {
        name: 'Property Condition',
        status: 'pending',
        icon: 'construction',
        details: 'Physical inspection scheduled',
      },
    ],
  };

  const fraudScore = 0.08; // 8% fraud risk
  const overallStatus = fraudScore < 0.15 ? 'safe' : fraudScore < 0.4 ? 'review' : 'fraud';

  const getCheckIcon = (icon: string, status: string) => {
    return icon;
  };

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-5xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline mb-4"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>
          <Link href="/properties" className="text-primary hover:underline mb-4 inline-flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
            Back to Property
          </Link>
          <h1 className="text-4xl font-headline text-primary mb-2">Property Verification Report</h1>
          <p className="text-on-surface-variant">{property.title}</p>
        </div>

        {/* Verification Status Card */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Overall Status */}
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase mb-2">Overall Status</p>
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  {overallStatus === 'safe' && <span className="material-symbols-outlined text-2xl text-primary">verified_user</span>}
                  {overallStatus === 'review' && <span className="material-symbols-outlined text-2xl text-amber-600">pending_actions</span>}
                  {overallStatus === 'fraud' && <span className="material-symbols-outlined text-2xl text-error">dangerous</span>}
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary capitalize">{overallStatus}</p>
                  <p className="text-sm text-on-surface-variant">Safe to purchase</p>
                </div>
              </div>
            </div>

            {/* Fraud Score */}
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase mb-2">Fraud Risk Score</p>
              <div className="mb-2">
                <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                  <div className="bg-primary h-full" style={{ width: `${fraudScore * 100}%` }}></div>
                </div>
              </div>
              <p className="text-2xl font-bold text-primary">{(fraudScore * 100).toFixed(1)}%</p>
              <p className="text-xs text-on-surface-variant">Very Low Risk</p>
            </div>

            {/* Verification Date */}
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase mb-2">Verification Date</p>
              <p className="text-2xl font-bold text-primary">1 May 2024</p>
              <p className="text-sm text-on-surface-variant">Verified today at 2:45 PM</p>
            </div>
          </div>
        </div>

        {/* Verification Details */}
        <div className="bg-surface-container rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-headline text-on-surface mb-8">Verification Checks</h2>

          <div className="space-y-4">
            {property.checks.map((check, idx) => (
                <div key={idx} className="border border-outline-variant rounded-2xl p-6 hover:bg-surface-container-high transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`material-symbols-outlined text-2xl ${check.status === 'verified' ? 'text-primary' : 'text-amber-600'}`}>
                        {getCheckIcon(check.icon, check.status)}
                      </span>
                      <h3 className="font-semibold text-on-surface">{check.name}</h3>
                      {check.status === 'verified' && (
                        <span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">task_alt</span>
                          Verified
                        </span>
                      )}
                      {check.status === 'pending' && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          Pending
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-on-surface-variant">{check.details}</p>
                    {check.matchScore && (
                      <p className="text-xs text-on-surface-variant mt-2">
                        Match Score: {(check.matchScore * 100).toFixed(0)}%
                      </p>
                    )}
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-xl">info</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Title Details */}
          <div className="bg-surface-container rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-xl">description</span>
              <h3 className="text-lg font-semibold text-on-surface">Title Information</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-on-surface-variant mb-1">TITLE NUMBER</p>
                <p className="font-mono text-sm font-bold text-primary">{property.titleNumber}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant mb-1">REGISTERED OWNER</p>
                <p className="text-sm font-semibold text-on-surface">{property.owner}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant mb-1">REGISTRATION DATE</p>
                <p className="text-sm text-on-surface">15 May 2010</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant mb-1">PROPERTY DESCRIPTION</p>
                <p className="text-sm text-on-surface">Land in Lavington, Nairobi</p>
              </div>
            </div>
          </div>

          {/* Caveats & Encumbrances */}
          <div className="bg-surface-container rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-xl">assignment_turned_in</span>
              <h3 className="text-lg font-semibold text-on-surface">Caveats & Encumbrances</h3>
            </div>
            <div className="text-center py-8">
              <span className="material-symbols-outlined text-primary text-5xl mb-2 block">check_circle</span>
              <p className="text-sm text-on-surface-variant">No caveats or encumbrances found</p>
              <p className="text-xs text-on-surface-variant mt-2">Property is clear and unencumbered</p>
            </div>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="bg-surface-container rounded-3xl p-8 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary text-xl">security</span>
            <h3 className="text-lg font-semibold text-on-surface">Risk Assessment</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-surface-container-low rounded-2xl">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-1">verified</span>
                <div>
                  <p className="font-semibold text-green-700 text-sm">Title is authentic and registered</p>
                  <p className="text-xs text-on-surface-variant mt-1">The title deed has been verified with Ardhisasa Land Registry</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low rounded-2xl">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-1">badge</span>
                <div>
                  <p className="font-semibold text-green-700 text-sm">Seller identity verified</p>
                  <p className="text-xs text-on-surface-variant mt-1">Seller ID matches the registered owner on title deed</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low rounded-2xl">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-1">gavel</span>
                <div>
                  <p className="font-semibold text-green-700 text-sm">No legal disputes</p>
                  <p className="text-xs text-on-surface-variant mt-1">No pending court cases or tribunal disputes on record</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 px-6 py-3 bg-primary text-on-primary rounded-2xl font-semibold hover:bg-primary-dim transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">download</span>
            Download Report
          </button>
          <button className="flex-1 px-6 py-3 border border-primary text-primary rounded-2xl font-semibold hover:bg-primary/10 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">share</span>
            Share Report
          </button>
        </div>
      </div>
    </main>
  );
}
                <div>
                  <p className="font-semibold text-green-700 text-sm">No legal disputes</p>
                  <p className="text-xs text-on-surface-variant mt-1">No pending court cases or tribunal disputes on record</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 px-6 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:bg-primary-dim transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">download</span>
            Download Report
          </button>
          <button className="flex-1 px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all">
            Share Report
          </button>
        </div>
      </div>
    </main>
  );
}
