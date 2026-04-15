'use client';

import Image from 'next/image';

export const ArchitecturalSection = () => {
  return (
    <section className="py-24 px-8 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/2">
          <span className="text-xs font-label font-bold tracking-[0.2em] text-primary uppercase">Blueprint Review</span>
          <h2 className="text-4xl font-headline text-on-surface mt-4 mb-6">
            Unrivaled Detail, <br /> Uncompromised Quality.
          </h2>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            Every KROS-listed asset includes high-fidelity 3D structural reports and detailed floor plan analysis. We
            don't just sell property; we verify engineering excellence.
          </p>

          {/* Custom Scrubber Mockup */}
          <div className="space-y-4">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold font-label">FLOOR PLAN ANALYSIS - UNIT 402</span>
              <span className="text-xs text-primary font-bold">04 / 12</span>
            </div>
            <div className="h-[2px] w-full bg-outline-variant/30 relative">
              <div className="absolute top-0 left-0 h-full w-[33%] bg-primary"></div>
            </div>
            <div className="flex gap-4 pt-4">
              <button className="w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
                <span className="material-symbols-outlined text-sm">west</span>
              </button>
              <button className="w-10 h-10 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
                <span className="material-symbols-outlined text-sm">east</span>
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/5">
          <Image
            alt="Architectural Plan"
            className="w-full rounded-lg mix-blend-multiply opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN9NsE_JeZalDzOwRj6AZ_VmQCNDLvacYhZmWRWSz02pQb6TOBeXP6l9VShsCZ_jYeRa96O4FsKmUxEejNriAxAhgx-K6ZtuGNChVQYnB3kSt4m9gRerjwg3QBy0yIq9eqjDzhfFaEISOKbWK-sS3nC5JwIOBXpYHy-m4_jFvMlGFwWs8qN3doL4uUJNfyX7qe9gxoLOvtU0Td7v_S388zdZYjOKG7EXhAdEWsdtly9miAux1n6Ub4hHKLHXu7JFqHwV7WxNw2xNAE"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
    </section>
  );
};
