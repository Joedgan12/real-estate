'use client';

export const CTASection = () => {
  return (
    <section className="py-32 px-8 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 african-pattern opacity-10"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-10">
        <h2 className="text-4xl md:text-6xl font-headline text-on-primary leading-tight">
          Secure your legacy in the <span className="italic font-normal">Kenyan landscape.</span>
        </h2>
        <p className="text-on-primary/70 text-lg max-w-2xl mx-auto">
          Join a network of sophisticated global investors leveraging institutional intelligence to build wealth in
          East Africa's most resilient economy.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-12 py-5 bg-on-primary text-primary rounded-2xl font-extrabold tracking-widest uppercase text-xs hover:bg-surface-container-lowest transition-all">
            Request Investor Prospectus
          </button>
          <button className="px-12 py-5 border border-on-primary/30 text-on-primary rounded-2xl font-extrabold tracking-widest uppercase text-xs hover:bg-on-primary/10 transition-all">
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  );
};
