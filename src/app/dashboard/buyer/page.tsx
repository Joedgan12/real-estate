import Link from 'next/link';

export default function BuyerDashboardPage() {
  const stats = [
    { label: 'Properties Viewed', value: 24, icon: 'visibility' },
    { label: 'Offers Made', value: 3, icon: 'local_offer' },
    { label: 'Pre-Approved', value: '15M', icon: 'verified' },
    { label: 'Portfolio Value', value: '85M', icon: 'trending_up' },
  ];

  const savedProperties = [
    {
      id: '1',
      title: 'Lavington Apartment',
      location: 'Lavington',
      price: 16500000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8Pkzazx5qk_LmEm1hu3EzC8OG',
    },
    {
      id: '2',
      title: 'Westlands Suite',
      location: 'Westlands',
      price: 24000000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMRpQ8iad5sHHKG6c8VCgk8xl2CP',
    },
  ];

  const offers = [
    {
      id: '1',
      property: 'Lavington Apartment',
      offerPrice: 16000000,
      status: 'pending',
      madeDate: '2024-04-28',
    },
    {
      id: '2',
      property: 'Karen Villa',
      offerPrice: 42000000,
      status: 'accepted',
      madeDate: '2024-04-20',
    },
  ];

  const automationHighlights = [
    'Saved preferences trigger daily top-match recommendations',
    'Watched listings generate instant price-drop alerts',
    'Offer expiry reminders send 24 hours before deadlines',
    'Rejected offers automatically return similar alternatives',
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-headline text-primary">Welcome, Jane</h1>
            <Link href="/settings" className="text-primary hover:underline flex items-center gap-2">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </div>
          <p className="text-on-surface-variant text-lg">Manage your property search and investment journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-surface-container rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">{stat.icon}</span>
                </div>
                <span className="text-2xl font-bold text-primary">{stat.value}</span>
              </div>
              <p className="text-on-surface-variant text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pending Offers */}
            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">My Offers</h2>
              <div className="space-y-4">
                {offers.map((offer) => (
                  <div key={offer.id} className="flex items-center justify-between p-4 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all">
                    <div>
                      <h3 className="font-semibold text-on-surface">{offer.property}</h3>
                      <p className="text-sm text-on-surface-variant">Offered: KSh {offer.offerPrice.toLocaleString()}</p>
                      <p className="text-xs text-on-surface-variant mt-1">Made on {offer.madeDate}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          offer.status === 'accepted'
                            ? 'bg-primary/20 text-primary'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {offer.status === 'accepted' ? '✓ Accepted' : '⏳ Pending'}
                      </div>
                      <span className="material-symbols-outlined cursor-pointer">more_vert</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Calculator Quick Access */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-8 border border-primary/20">
              <h3 className="text-xl font-headline text-primary mb-4">Calculate Affordability</h3>
              <p className="text-on-surface-variant mb-6">See if a property fits your budget with our financial calculator</p>
              <Link href="/calculator" className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-on-primary rounded-lg font-semibold hover:bg-primary-dim transition-all">
                <span className="material-symbols-outlined">functions</span>
                Open Calculator
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-surface-container rounded-3xl p-6 border border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                <h3 className="text-lg font-headline text-on-surface">Automation Center</h3>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                {automationHighlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="material-symbols-outlined text-sm text-primary flex-shrink-0">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Saved Properties */}
            <div className="bg-surface-container rounded-3xl p-6">
              <h3 className="text-lg font-headline text-on-surface mb-4">Saved Properties</h3>
              <div className="space-y-4">
                {savedProperties.map((prop) => (
                  <Link key={prop.id} href={`/properties/${prop.id}`} className="block p-3 rounded-lg hover:bg-surface-container-high transition-all">
                    <p className="font-semibold text-on-surface text-sm">{prop.title}</p>
                    <p className="text-xs text-on-surface-variant">{prop.location}</p>
                    <p className="text-sm font-bold text-primary mt-2">KSh {prop.price.toLocaleString()}</p>
                  </Link>
                ))}
              </div>
              <Link href="/properties" className="mt-4 block text-center py-2 border border-primary text-primary rounded-lg text-sm font-semibold hover:bg-primary/10 transition-all">
                View All
              </Link>
            </div>

            {/* Mortgage Pre-Approval */}
            <div className="bg-surface-container rounded-3xl p-6">
              <h3 className="text-lg font-headline text-on-surface mb-4">Financing</h3>
              <div className="mb-4">
                <p className="text-sm text-on-surface-variant mb-2">Pre-Approved Amount</p>
                <p className="text-2xl font-bold text-primary">KSh 15M</p>
              </div>
              <button className="w-full px-4 py-2 border border-primary text-primary rounded-lg text-sm font-semibold hover:bg-primary/10 transition-all">
                View Loan Options
              </button>
            </div>

            {/* AI Recommendations */}
            <div className="bg-surface-container rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">auto_insights</span>
                <h3 className="text-lg font-headline text-on-surface">AI Recommendations</h3>
              </div>
              <p className="text-sm text-on-surface-variant mb-4">Based on your search history, we found 3 properties matching your criteria</p>
              <Link href="/properties?ai=true" className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
                View Recommendations
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
