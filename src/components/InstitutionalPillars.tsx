'use client';

interface PillarProps {
  icon: string;
  title: string;
  description: string;
  link: string;
  linkText: string;
}

const Pillar = ({ icon, title, description, link, linkText }: PillarProps) => (
  <div className="space-y-6 group">
    <div className="w-12 h-12 flex items-center justify-center bg-surface-container-highest rounded-lg text-primary">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <h3 className="text-xl font-headline text-on-surface">{title}</h3>
    <p className="text-on-surface-variant text-sm leading-relaxed">{description}</p>
    <a
      className="inline-flex items-center text-primary text-xs font-bold uppercase tracking-widest gap-2 group-hover:underline underline-offset-4 decoration-primary/30"
      href={link}
    >
      {linkText} <span className="material-symbols-outlined text-sm">open_in_new</span>
    </a>
  </div>
);

export const InstitutionalPillars = () => {
  const pillars = [
    {
      icon: 'verified_user',
      title: 'Verified Portfolios',
      description:
        'Every property undergoes a 12-point forensic verification process including multi-tier title search and physical boundary validation by KROS-certified surveyors.',
      link: '#',
      linkText: 'Verification Protocol',
    },
    {
      icon: 'account_balance',
      title: 'Institutional Security',
      description:
        'We utilize Escrow-based settlement structures and blockchain title tokenization to ensure your investment is immutable and legally defensible globally.',
      link: '#',
      linkText: 'Security Framework',
    },
    {
      icon: 'public',
      title: 'Direct Diaspora Investment',
      description:
        'Bridge the distance with a seamless digital interface. Manage your Kenyan assets from London, New York, or Dubai with real-time portfolio tracking.',
      link: '#',
      linkText: 'Investment Portal',
    },
  ];

  return (
    <section className="py-24 px-8 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-headline text-primary mb-4">The KROS Standard</h2>
            <p className="text-on-surface-variant leading-relaxed">
              A rigorous institutional framework designed to mitigate risk and maximize liquidity in the Kenyan property
              market.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="h-1 w-24 bg-primary/20 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/3"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, idx) => (
            <Pillar key={idx} {...pillar} />
          ))}
        </div>
      </div>
    </section>
  );
};
