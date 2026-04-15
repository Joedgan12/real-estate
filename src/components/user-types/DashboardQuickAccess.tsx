import React from 'react';

interface QuickActionItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface DashboardQuickAccessProps {
  userType: 'buyer' | 'renter' | 'landlord' | 'agent';
  actions: QuickActionItem[];
}

const DashboardQuickAccess: React.FC<DashboardQuickAccessProps> = ({ userType, actions }) => {
  const typeColors = {
    buyer: 'border-blue-200 bg-blue-50',
    renter: 'border-green-200 bg-green-50',
    landlord: 'border-orange-200 bg-orange-50',
    agent: 'border-purple-200 bg-purple-50',
  };

  const typeHoverColors = {
    buyer: 'hover:bg-blue-100',
    renter: 'hover:bg-green-100',
    landlord: 'hover:bg-orange-100',
    agent: 'hover:bg-purple-100',
  };

  const typeTextColors = {
    buyer: 'text-blue-700',
    renter: 'text-green-700',
    landlord: 'text-orange-700',
    agent: 'text-purple-700',
  };

  return (
    <div className={`border rounded-lg p-6 ${typeColors[userType]}`}>
      <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={`p-4 rounded-lg border border-gray-200 ${typeHoverColors[userType]} transition-colors flex flex-col items-center justify-center gap-2 bg-white`}
          >
            <span className="text-2xl">{action.icon}</span>
            <span className={`text-xs text-center font-semibold ${typeTextColors[userType]}`}>
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DashboardQuickAccess;
