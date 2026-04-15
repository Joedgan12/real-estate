'use client';

export default function ServiceProviderDashboardPage() {
  const stats = [
    {
      label: 'Active Jobs',
      value: '7',
      icon: 'assignment_turned_in',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      label: 'Completed',
      value: '34',
      icon: 'done_all',
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      label: 'Rating',
      value: '4.9',
      icon: 'star',
      color: 'bg-amber-100 text-amber-600',
    },
    {
      label: 'Monthly Earnings',
      value: '₦185K',
      icon: 'account_balance_wallet',
      color: 'bg-green-100 text-green-600',
    },
  ];

  const activeJobs = [
    {
      id: 1,
      type: 'Plumbing',
      property: 'Westlands Modern Apartment',
      description: 'Fix leaking faucet and replace pipes',
      status: 'in_progress',
      startDate: '2024-01-22',
      dueDate: '2024-01-25',
      budget: '₦8,500',
      client: 'James Kipchoge',
      priority: 'normal',
    },
    {
      id: 2,
      type: 'Electrical',
      property: 'Karen Garden Estate',
      description: 'Install new lighting system throughout property',
      status: 'pending',
      startDate: '2024-01-24',
      dueDate: '2024-02-02',
      budget: '₦32,000',
      client: 'Mary Otieno',
      priority: 'high',
    },
    {
      id: 3,
      type: 'Carpentry',
      property: 'Runda Luxury Flat',
      description: 'Build custom shelving in master bedroom',
      status: 'pending',
      startDate: '2024-01-28',
      dueDate: '2024-02-05',
      budget: '₦45,000',
      client: 'David Mwangi',
      priority: 'normal',
    },
    {
      id: 4,
      type: 'General Maintenance',
      property: 'Kilimani Complex',
      description: 'Paint exterior walls and fix cracks',
      status: 'in_progress',
      startDate: '2024-01-20',
      dueDate: '2024-02-03',
      budget: '₦95,000',
      client: 'Corporate Property Management',
      priority: 'high',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-700 border-emerald-300';
      case 'in_progress':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'normal':
        return 'text-amber-600 bg-amber-50';
      case 'low':
        return 'text-emerald-600 bg-emerald-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const recentReviews = [
    { name: 'James Kipchoge', rating: 5, comment: 'Excellent work! Very professional.' },
    { name: 'Mary Otieno', rating: 5, comment: 'Fast and reliable. Highly recommended!' },
    { name: 'David Mwangi', rating: 4, comment: 'Good quality work. Will hire again.' },
  ];

  const automationHighlights = [
    'New jobs are matched instantly by service type, location, and availability',
    'Landlord and tenant notifications trigger automatically on job acceptance',
    'Completion events queue payment release and review requests',
    'Invoices are generated automatically when jobs close',
  ];

  return (
    <>
      <main className="min-h-screen bg-surface pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-headline text-on-surface mb-2">Service Provider Portal</h1>
            <p className="text-on-surface-variant text-lg">Manage jobs, connect with property owners, and grow your business</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
            <div key={index} className="bg-surface-container rounded-3xl p-6 border border-outline">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                  <span className="material-symbols-outlined">{stat.icon}</span>
                </div>
                <p className="text-on-surface-variant text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-on-surface">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Active Jobs */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-headline text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined">assignment</span>
                    Active Jobs
                  </h2>
                  <button className="px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-base">add</span>
                    New Job
                  </button>
                </div>

                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-surface-container rounded-lg border border-outline p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                              {job.type}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(
                                job.priority
                              )}`}
                            >
                              {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)} Priority
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-on-surface">{job.property}</h3>
                          <p className="text-on-surface-variant text-sm mt-1">{job.description}</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold border whitespace-nowrap ml-4 ${getStatusColor(
                            job.status
                          )}`}
                        >
                          {job.status === 'in_progress' ? 'In Progress' : 'Pending'}
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-4 pt-4 border-t border-outline">
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Client</p>
                          <p className="text-on-surface font-semibold text-sm">{job.client}</p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Start Date</p>
                          <p className="text-on-surface font-semibold text-sm">
                            {new Date(job.startDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Due Date</p>
                          <p className="text-on-surface font-semibold text-sm">
                            {new Date(job.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Budget</p>
                          <p className="text-primary font-bold text-sm">{job.budget}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 px-4 py-2 bg-secondary text-on-secondary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                          <span className="material-symbols-outlined text-base">edit</span>
                          Update Status
                        </button>
                        <button className="flex-1 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm flex items-center justify-center gap-2">
                          <span className="material-symbols-outlined text-base">message</span>
                          Message Client
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-4 px-4 py-3 border border-outline text-on-surface rounded-lg font-semibold hover:bg-surface transition-colors">
                  View All Jobs
                </button>
              </div>

              {/* Performance Metrics */}
              <div className="bg-surface-container rounded-lg border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">trending_up</span>
                  Performance This Month
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-surface rounded-lg">
                    <p className="text-2xl font-bold text-primary">₦185K</p>
                    <p className="text-xs text-on-surface-variant font-semibold mt-1">Total Earnings</p>
                  </div>
                  <div className="text-center p-4 bg-surface rounded-lg">
                    <p className="text-2xl font-bold text-emerald-600">12</p>
                    <p className="text-xs text-on-surface-variant font-semibold mt-1">Jobs Completed</p>
                  </div>
                  <div className="text-center p-4 bg-surface rounded-lg">
                    <p className="text-2xl font-bold text-amber-600">4.9/5</p>
                    <p className="text-xs text-on-surface-variant font-semibold mt-1">Average Rating</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-surface-container rounded-lg border border-primary/20 p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">auto_awesome</span>
                  Automation Center
                </h3>

                <ul className="space-y-2 text-sm text-on-surface-variant">
                  {automationHighlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="material-symbols-outlined text-sm text-primary flex-shrink-0">check_circle</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent Reviews */}
              <div className="bg-surface-container rounded-lg border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">star</span>
                  Recent Reviews
                </h3>

                <div className="space-y-4">
                  {recentReviews.map((review, index) => (
                    <div key={index} className="pb-3 border-b border-outline last:border-0 last:pb-0">
                      <div className="flex items-start justify-between mb-1">
                        <p className="font-semibold text-on-surface text-sm">{review.name}</p>
                        <div className="flex gap-0.5">
                          {[...Array(review.rating)].map((_, i) => (
                            <span key={i} className="text-amber-500 text-sm">
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-on-surface-variant italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-4 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm">
                  View All Reviews
                </button>
              </div>

              {/* Verification Status */}
              <div className="bg-surface-container rounded-2xl border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">shield</span>
                  Verification Status
                </h3>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600 text-base">verified</span>
                    <span className="text-sm text-on-surface">Identity Verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600 text-base">verified</span>
                    <span className="text-sm text-on-surface">Skills Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600 text-base">verified</span>
                    <span className="text-sm text-on-surface">Insurance Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-amber-600 text-base">schedule</span>
                    <span className="text-sm text-on-surface">Background Check - Pending</span>
                  </div>
                </div>

                <button className="w-full mt-4 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm">
                  Update Credentials
                </button>
              </div>

              {/* Payment Info */}
              <div className="bg-surface-container rounded-lg border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">account_balance_wallet</span>
                  Payment Methods
                </h3>

                <div className="space-y-2 mb-4">
                  <div className="p-3 bg-surface rounded border border-outline flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined">phone_android</span>
                      <span className="text-sm font-semibold text-on-surface">M-Pesa: 0712345678</span>
                    </div>
                    <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Active</span>
                  </div>
                </div>

                <button className="w-full px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm">
                  Add Payment Method
                </button>
              </div>

              {/* Help & Support */}
              <div className="bg-primary/10 rounded-lg border border-primary/30 p-6 text-center">
                <p className="text-sm text-on-surface-variant mb-4">Need assistance with a job?</p>
                <button className="w-full px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-base">help</span>
                  Get Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
