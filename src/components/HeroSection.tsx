'use client';

import Image from 'next/image';

export const HeroSection = () => {
  return (
    <section className="relative min-h-[921px] flex items-center px-8 lg:px-24 overflow-hidden bg-surface">
      <div className="absolute inset-0 african-pattern pointer-events-none"></div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto relative z-10">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary-container">
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest font-label">
              Institutional Grade Verified
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-headline leading-[1.1] text-primary">
            Redefining Kenyan <br /> Real Estate for the <br />
            <span className="italic font-normal">Global Investor.</span>
          </h1>

          <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
            KROS provides secure access to Kenya's most prestigious institutional-grade assets. With verified titles
            and blockchain-backed transparency, we protect the capital of the global Kenyan diaspora and institutional
            partners.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-primary text-on-primary rounded-lg font-semibold tracking-wide flex items-center gap-2 hover:bg-primary-dim transition-all shadow-xl shadow-primary/10">
              Explore Portfolios
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button className="px-8 py-4 bg-surface-container-high text-on-surface rounded-lg font-semibold tracking-wide hover:bg-surface-container-highest transition-all">
              Institutional Security
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-6 relative flex justify-end">
          <div className="relative w-full aspect-[4/5] max-w-md">
            <div className="absolute -top-6 -left-6 w-full h-full border border-primary/20 rounded-xl"></div>
            <Image
              alt="Successful Kenyan investment community professionals"
              className="w-full h-full object-cover rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8Pkzazx5qk_LmEm1hu3EzC8OG-_C-fGX_qXBlm-oZw_Bv0eu-Pg8isyTYLMwRLy1CAAY_BuFKOiruZtkUqtxSiqRvttJFLH_xdaxbDLyt5bvrnrBUjINZPnMqJWUPpYbmx_coqrqFP4f0db6hTwETg96bfrWGbLR6_rVn7a03uwLOsOal3s1sWNYKHgDS-Tj_wQ_LwFJ4SXvH2itV9-OVKOu7Sr1yrcjLKjAGd8qU7Tf7J43djd5Bxr8e9FPM8YA3qWBJ3F-48Pj"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: '100%' }}
            />

            {/* Architectural Badge */}
            <div className="absolute -bottom-8 -right-8 glass-panel p-8 rounded-xl shadow-lg border border-outline-variant/10 max-w-[240px]">
              <span className="text-3xl font-headline text-primary">KSh 1.2B+</span>
              <p className="text-xs font-label uppercase tracking-tighter mt-1 text-on-surface-variant">
                Institutional Assets Under Management
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
