'use client';

export const Footer = () => {
  const footerLinks = [
    { href: '#', label: 'Legal Registry' },
    { href: '#', label: 'Privacy Protocol' },
    { href: '#', label: 'Investor Relations' },
    { href: '#', label: 'Sustainability' },
  ];

  return (
    <footer className="bg-[#f6f3ee] dark:bg-stone-900 w-full py-16 px-8 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="text-xl font-bold text-emerald-900 dark:text-emerald-50 font-headline tracking-tighter">
            KROS
          </div>
          <p className="text-xs uppercase tracking-[0.05em] font-['Manrope'] text-stone-500 max-w-xs">
            Institutional Real Estate Advisory & Asset Management for the Kenyan Frontier.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                className="text-stone-500 dark:text-stone-400 text-xs uppercase tracking-[0.05em] font-['Manrope'] hover:underline decoration-emerald-900/30 underline-offset-4 transition-all"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.05em] font-['Manrope'] text-stone-500">
            © {new Date().getFullYear()} KROS Institutional Real Estate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
