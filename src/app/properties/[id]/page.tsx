'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  // Mock property data
  const property = {
    id: params.id,
    title: 'Lavington Apartment',
    location: 'Lavington, Nairobi',
    price: 16500000,
    beds: 2,
    baths: 2,
    sqft: 1200,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8Pkzazx5qk_LmEm1hu3EzC8OG-_C-fGX_qXBlm-oZw_Bv0eu-Pg8isyTYLMwRLy1CAAY_BuFKOiruZtkUqtxSiqRvttJFLH_xdaxbDLyt5bvrnrBUjINZPnMqJWUPpYbmx_coqrqFP4f0db6hTwETg96bfrWGbLR6_rVn7a03uwLOsOal3s1sWNYKHgDS-Tj_wQ_LwFJ4SXvH2itV9-OVKOu7Sr1yrcjLKjAGd8qU7Tf7J43djd5Bxr8e9FPM8YA3qWBJ3F-48Pj',
    fraudScore: 0.08,
    areaScore: 88,
    description: 'Modern, well-maintained apartment in prime Lavington location',
    amenities: ['Swimming Pool', 'Gym', 'Security', '24/7 Power', 'WiFi'],
    seller: {
      name: 'John Mwangi',
      phone: '+254712345678',
      rating: 4.9,
    },
  };

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Breadcrumb */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Images & Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="mb-6 rounded-xl overflow-hidden">
              <Image
                src={property.image}
                alt={property.title}
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: '100%', height: '400px', objectFit: 'cover' }}
              />
            </div>

            {/* Property Info */}
            <div className="mb-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-4xl font-headline text-primary mb-2">{property.title}</h1>
                  <p className="text-on-surface-variant">{property.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">KSh {property.price.toLocaleString()}</p>
                </div>
              </div>

              {/* Verification Badges */}
              <div className="flex gap-4 mb-4">
                <div className="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-xs font-bold">
                  ✓ Verified
                </div>
                <div className="px-3 py-1 bg-surface-container text-on-surface rounded-full text-xs font-bold">
                  Area Score: {property.areaScore}/100
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-surface-container rounded-xl">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{property.beds}</p>
                <p className="text-xs text-on-surface-variant">Bedrooms</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{property.baths}</p>
                <p className="text-xs text-on-surface-variant">Bathrooms</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{property.sqft}</p>
                <p className="text-xs text-on-surface-variant">Sq Ft</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-headline text-on-surface mb-4">About This Property</h2>
              <p className="text-on-surface-variant leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-headline text-on-surface mb-4">Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <p className="text-on-surface">{amenity}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: CTA & Seller Info */}
          <div>
            {/* Seller Card */}
            <div className="bg-surface-container rounded-xl p-6 mb-6 sticky top-24">
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold">
                    {property.seller.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-on-surface">{property.seller.name}</p>
                    <p className="text-xs text-on-surface-variant">Real Estate Agent</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-2">
                  <span className="text-primary">★</span>
                  <span>{property.seller.rating} rating</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <button className="w-full px-6 py-3 bg-primary text-on-primary rounded-lg font-semibold hover:bg-primary-dim transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">phone</span>
                  Contact Seller
                </button>
                <button className="w-full px-6 py-3 bg-surface-container-high text-on-surface rounded-lg font-semibold hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">calendar_month</span>
                  Schedule Viewing
                </button>
                <button className="w-full px-6 py-3 border border-outline text-on-surface rounded-lg font-semibold hover:bg-surface-container-low transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">share</span>
                  Share Property
                </button>
              </div>

              {/* Financial Info */}
              <div className="mt-6 pt-6 border-t border-outline-variant">
                <p className="text-xs text-on-surface-variant mb-3">FINANCING OPTIONS</p>
                <button className="w-full px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-semibold hover:bg-primary/20 transition-all">
                  Calculate Mortgage
                </button>
              </div>
            </div>

            {/* Fraud Score Detail */}
            <div className="bg-surface-container rounded-xl p-6">
              <p className="text-xs font-label font-bold text-primary uppercase mb-2">Verification Status</p>
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-on-surface">Title Verified</span>
                  <span className="text-sm font-bold text-primary">✓</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-on-surface">No Caveats</span>
                  <span className="text-sm font-bold text-primary">✓</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface">Zoning Compliant</span>
                  <span className="text-sm font-bold text-primary">✓</span>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                All verification checks passed. This property is safe for purchase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
