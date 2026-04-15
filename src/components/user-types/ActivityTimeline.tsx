import React from 'react';

interface ActivityItem {
  id: string;
  type: 'offer' | 'message' | 'alert' | 'update' | 'transaction' | 'maintenance';
  title: string;
  description: string;
  timestamp: Date;
  icon: React.ReactNode;
  actionUrl?: string;
}

interface ActivityTimelineProps {
  userType: 'buyer' | 'renter' | 'landlord' | 'agent';
  activities: ActivityItem[];
  onActivityClick?: (activity: ActivityItem) => void;
}

const ActivityTimeline: React.FC<ActivityTimelineProps> = ({
  userType,
  activities,
  onActivityClick,
}) => {
  const typeColors = {
    buyer: 'border-blue-200 bg-blue-50',
    renter: 'border-green-200 bg-green-50',
    landlord: 'border-orange-200 bg-orange-50',
    agent: 'border-purple-200 bg-purple-50',
  };

  const typeLineColors = {
    buyer: 'bg-blue-500',
    renter: 'bg-green-500',
    landlord: 'bg-orange-500',
    agent: 'bg-purple-500',
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className={`border rounded-lg p-6 ${typeColors[userType]}`}>
      <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No recent activity</p>
        ) : (
          activities.map((activity, index) => (
            <div
              key={activity.id}
              onClick={() => onActivityClick?.(activity)}
              className={`flex gap-4 pb-4 ${
                index !== activities.length - 1 ? 'border-b border-gray-300' : ''
              } ${onActivityClick ? 'cursor-pointer hover:opacity-75' : ''}`}
            >
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className={`text-2xl p-2 rounded-full bg-white mb-2`}>
                  {activity.icon}
                </div>
                {index !== activities.length - 1 && (
                  <div className={`w-0.5 h-12 ${typeLineColors[userType]}`} />
                )}
              </div>
              <div className="pt-2 flex-grow">
                <p className="font-semibold text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">{formatTime(activity.timestamp)}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityTimeline;
