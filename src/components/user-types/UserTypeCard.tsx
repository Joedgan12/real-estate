import React from 'react';

interface UserTypeCardProps {
  type: 'buyer' | 'renter' | 'landlord' | 'agent';
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  onSelect?: () => void;
  isSelected?: boolean;
}

const UserTypeCard: React.FC<UserTypeCardProps> = ({
  type,
  title,
  description,
  icon,
  features,
  onSelect,
  isSelected = false,
}) => {
  const typeColors = {
    buyer: 'border-blue-500 hover:shadow-blue-100',
    renter: 'border-green-500 hover:shadow-green-100',
    landlord: 'border-orange-500 hover:shadow-orange-100',
    agent: 'border-purple-500 hover:shadow-purple-100',
  };

  const typeTextColors = {
    buyer: 'text-blue-600',
    renter: 'text-green-600',
    landlord: 'text-orange-600',
    agent: 'text-purple-600',
  };

  return (
    <div
      onClick={onSelect}
      className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${typeColors[type]} ${
        isSelected ? 'ring-2 ring-offset-2' : ''
      } ${onSelect ? 'hover:shadow-lg' : ''}`}
    >
      <div className={`text-4xl mb-4 ${typeTextColors[type]}`}>{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="space-y-2">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start">
            <span className={`mr-2 ${typeTextColors[type]}`}>✓</span>
            <span className="text-sm text-gray-700">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserTypeCard;
