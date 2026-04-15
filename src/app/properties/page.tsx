import Link from 'next/link';
import Image from 'next/image';

export default function PropertiesPage() {
  const properties = [
    {
      id: '1',
      title: 'Lavington Apartment',
      location: 'Lavington, Nairobi',
      price: 16500000,
      beds: 2,
      baths: 2,
      sqft: 1200,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8Pkzazx5qk_LmEm1hu3EzC8OG-_C-fGX_qXBlm-oZw_Bv0eu-Pg8isyTYLMwRLy1CAAY_BuFKOiruZtkUqtxSiqRvttJFLH_xdaxbDLyt5bvrnrBUjINZPnMqJWUPpYbmx_coqrqFP4f0db6hTwETg96bfrWGbLR6_rVn7a03uwLOsOal3s1sWNYKHgDS-Tj_wQ_LwFJ4SXvH2itV9-OVKOu7Sr1yrcjLKjAGd8qU7Tf7J43djd5Bxr8e9FPM8YA3qWBJ3F-48Pj',
      areaScore: 88,
      verified: true,
    },
    {
      id: '2',
      title: 'Westlands Office Space',
      location: 'Westlands, Nairobi',
      price: 85000000,
      beds: 5,
      baths: 4,
      sqft: 3500,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDMRpQ8iad5sHHKG6c8VCgk8xl2CPKd-tdJgwAOfIFNXer4Uae45wxzCD_ZGSPQC1ZST2CBBK2bGELTXGc6r10lOLS0_AfRPsEZhmaUD4No2g0AiRbLYz9IWujxTTtFsMMh0nIj9fN9XaTFwqPcC7gmd8S2cSwCn2tnboWNXy14LZHmfQVC2VVe8Jk8Md3h6BjXZ65EF9vkT-khy3oJrydam-vrngcUJOUKrikXtizPyRfW1pRYNFTxMoTsnlkTjoe9_6dm0yb0Y9Ac',
      areaScore: 92,
      verified: true,
    },
    {
      id: '3',
      title: 'Diani Beach Villa',
      location: 'Diani, Mombasa',
      price: 42000000,
      beds: 3,
      baths: 3,
      sqft: 2200,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAg0QplJMxbG2zOK6vuqnnNbtlmkfRBmBLgwQD7Y3XO_W6GUKVPNgFEo3fWVyPiYfS3DzaQPEG3AX9SYZ7PaMtGOVmzrgdyV6kcDAvApTTT-cOuipAf_0dVX-gqZnl9m0tyrwu6szWw4MOIfikJT-_0rr2xpklAkCPVDzD2mZj6btSgE9N2y_LaW4M8mEn7c--lCONce_LvgGTg5_j2KqRGxinZgGF0da6I_yLMeG0vTe9ejjBuNAd5P0QmtVmFcaD3iDBt3dDknjmc',
      areaScore: 85,
      verified: true,
    },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline mb-4"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>          <h1 className="text-4xl font-headline text-primary mb-4">Browse Properties</h1>
          <p className="text-on-surface-variant text-lg">Find your next investment in Kenya's premium real estate market</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-surface-container rounded-xl p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2">LOCATION</label>
              <input
                type="text"
                placeholder="Enter location"
                className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2">MIN PRICE</label>
              <input
                type="number"
                placeholder="Min price"
                className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2">MAX PRICE</label>
              <input
                type="number"
                placeholder="Max price"
                className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full px-6 py-2 bg-primary text-on-primary rounded-lg font-semibold hover:bg-primary-dim transition-all">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {properties.map((property) => (
            <Link key={property.id} href={`/properties/${property.id}`}>
              <div className="bg-surface-container rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                  {property.verified && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-xs font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">verified</span>
                      Verified
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-headline text-primary mb-2 group-hover:underline">{property.title}</h3>
                  <p className="text-on-surface-variant text-sm mb-4">{property.location}</p>

                  {/* Price */}
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-primary">KSh {property.price.toLocaleString()}</p>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-outline-variant">
                    <div className="text-center">
                      <p className="font-bold text-on-surface">{property.beds}</p>
                      <p className="text-xs text-on-surface-variant">Beds</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-on-surface">{property.baths}</p>
                      <p className="text-xs text-on-surface-variant">Baths</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-on-surface">{property.sqft}</p>
                      <p className="text-xs text-on-surface-variant">Sq Ft</p>
                    </div>
                  </div>

                  {/* Area Score */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">{property.areaScore}</span>
                      </div>
                      <span className="text-xs text-on-surface-variant">Area Score</span>
                    </div>
                    <span className="material-symbols-outlined text-primary">arrow_forward</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <button className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all">
            Load More Properties
          </button>
        </div>
      </div>
    </main>
  );
}
