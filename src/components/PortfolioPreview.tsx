'use client';

import Image from 'next/image';

interface PropertyCardProps {
  alt: string;
  src: string;
  title: string;
  description?: string;
  badge?: string;
  price?: string;
  size?: 'main' | 'side';
}

const PropertyCard = ({ alt, src, title, description, badge, price, size = 'side' }: PropertyCardProps) => {
  if (size === 'main') {
    return (
      <div className="md:col-span-4 lg:col-span-8 bg-surface-container rounded-xl overflow-hidden relative group">
        <Image
          alt={alt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          src={src}
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: '100%', height: '100%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-10 text-on-primary">
          {badge && (
            <div className="mb-4 inline-block px-3 py-1 bg-primary-container/20 rounded-full border border-primary-container/30">
              <span className="text-[10px] font-bold tracking-widest font-label">{badge}</span>
            </div>
          )}
          <h3 className="text-3xl font-headline mb-2">{title}</h3>
          {description && <p className="text-on-primary/80 max-w-md">{description}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="md:col-span-2 lg:col-span-4 bg-surface-container-high rounded-xl overflow-hidden relative group">
      <Image
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        src={src}
        width={0}
        height={0}
        sizes="100vw"
        style={{ width: '100%', height: '100%' }}
      />
      <div className="absolute inset-0 bg-on-surface/40 group-hover:bg-on-surface/20 transition-colors"></div>
      <div className="absolute inset-x-0 bottom-0 p-6 glass-panel border-t border-outline-variant/10">
        <h4 className="font-headline text-lg">{title}</h4>
        <div className="flex justify-between items-center mt-2">
          {badge && <span className="text-xs font-label text-primary">{badge}</span>}
          {price && <span className="text-sm font-bold">{price}</span>}
        </div>
      </div>
    </div>
  );
};

export const PortfolioPreview = () => {
  return (
    <section className="py-24 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-label font-bold tracking-[0.2em] text-primary uppercase">Curated Assets</span>
          <h2 className="text-4xl font-headline text-on-surface mt-2">Institutional Tier 1 Properties</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 h-auto md:h-[800px]">
          <PropertyCard
            size="main"
            alt="Nairobi Skyline Office"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMRpQ8iad5sHHKG6c8VCgk8xl2CPKd-tdJgwAOfIFNXer4Uae45wxzCD_ZGSPQC1ZST2CBBK2bGELTXGc6r10lOLS0_AfRPsEZhmaUD4No2g0AiRbLYz9IWujxTTtFsMMh0nIj9fN9XaTFwqPcC7gmd8S2cSwCn2tnboWNXy14LZHmfQVC2VVe8Jk8Md3h6BjXZ65EF9vkT-khy3oJrydam-vrngcUJOUKrikXtizPyRfW1pRYNFTxMoTsnlkTjoe9_6dm0yb0Y9Ac"
            title="The Upperhill Meridian"
            description="Grade A commercial tower featuring sustainable LEED-certified architecture in Nairobi's financial heart."
            badge="COMMERCIAL GRADE"
          />

          <PropertyCard
            size="side"
            alt="Luxury Coastal Villa"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg0QplJMxbG2zOK6vuqnnNbtlmkfRBmBLgwQD7Y3XO_W6GUKVPNgFEo3fWVyPiYfS3DzaQPEG3AX9SYZ7PaMtGOVmzrgdyV6kcDAvApTTT-cOuipAf_0dVX-gqZnl9m0tyrwu6szWw4MOIfikJT-_0rr2xpklAkCPVDzD2mZj6btSgE9N2y_LaW4M8mEn7c--lCONce_LvgGTg5_j2KqRGxinZgGF0da6I_yLMeG0vTe9ejjBuNAd5P0QmtVmFcaD3iDBt3dDknjmc"
            title="Diani Sanctuary Villas"
            badge="PORTFOLIO EXCLUSIVE"
            price="$1.4M"
          />

          <PropertyCard
            size="side"
            alt="Modern Tech Hub"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0cieWrkqdT_OC54u5DEmgVBE4yw9Us0KEqjm1U_G22XoM8ginox5Y0TlXbENcy2RssTioDNr6Q-Nv_ORVXtzA7kNVpD1b4NttU3ksOw_a5VrGgw0xsd77-ES5VHlGIwGkaPLLnG0XCYdnZ_pGe3p8_DO9ZEP8RWPnW62IR2XN3LA_Y5QXvxl_ZxGLGEkCLDTJnN1SYbyOa0_91ne8eivPmQJcgsO30sK9FCmcsrd4eGStNK5vXFzKN5G9mVunnD_qnYuHrt5E2KlC"
            title="Westlands Tech Plaza"
            badge="Strategic Asset"
          />
        </div>
      </div>
    </section>
  );
};
