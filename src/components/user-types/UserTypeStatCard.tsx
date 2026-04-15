import React from 'react';

interface UserTypeStatCardProps {
  userType: 'buyer' | 'renter' | 'landlord' | 'agent';
  label: string;
  value: string | number;
  icon: React.ReactNode;
  statusColor?: 'green' | 'orange' | 'red' | 'blue' | 'gray';
  trend?: {
    direction: 'up' | 'down' | 'stable';
    percentage: number;
  };
  onClick?: () => void;
}

const UserTypeStatCard: React.FC<UserTypeStatCardProps> = ({
  userType,
  label,
  value,
  icon,
  statusColor = 'blue',
  trend,
  onClick,
}) => {
  const typeBackgrounds = {
    buyer: 'bg-blue-50 border-blue-200',
    renter: 'bg-green-50 border-green-200',
    landlord: 'bg-orange-50 border-orange-200',
    agent: 'bg-purple-50 border-purple-200',
  };

  const statusColors = {
    green: 'text-green-600 bg-green-50',
    orange: 'text-orange-600 bg-orange-50',
    red: 'text-red-600 bg-red-50',
    blue: 'text-blue-600 bg-blue-50',
    gray: 'text-gray-600 bg-gray-50',
  };

  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    stable: 'text-gray-600',
  };

  const trendIcons = {
    up: '↑',
    down: '↓',
    stable: '→',
  };

  return (
    <div
      onClick={onClick}
      className={`border rounded-lg p-4 ${typeBackgrounds[userType]} ${
        onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`text-2xl p-2 rounded ${statusColors[statusColor]}`}>{icon}</span>
        {trend && (
          <span className={`text-xs font-semibold ${trendColors[trend.direction]}`}>
            {trendIcons[trend.direction]} {trend.percentage}%
          </span>
        )}
      </div>
      <p className="text-xs text-gray-600 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </p>
    </div>
  );
};

export default UserTypeStatCard;
