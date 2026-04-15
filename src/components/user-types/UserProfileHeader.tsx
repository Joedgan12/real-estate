import React from 'react';

interface UserProfileProps {
  userType: 'buyer' | 'renter' | 'landlord' | 'agent';
  name: string;
  email: string;
  phone: string;
  verificationStatus: 'verified' | 'pending' | 'unverified';
  profilePicture?: string;
  additionalInfo?: Record<string, string | number>;
}

const UserProfileHeader: React.FC<UserProfileProps> = ({
  userType,
  name,
  email,
  phone,
  verificationStatus,
  profilePicture,
  additionalInfo,
}) => {
  const typeColors = {
    buyer: 'bg-blue-50 border-blue-200',
    renter: 'bg-green-50 border-green-200',
    landlord: 'bg-orange-50 border-orange-200',
    agent: 'bg-purple-50 border-purple-200',
  };

  const typeTextColors = {
    buyer: 'text-blue-700',
    renter: 'text-green-700',
    landlord: 'text-orange-700',
    agent: 'text-purple-700',
  };

  const verificationColors = {
    verified: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    unverified: 'bg-gray-100 text-gray-800',
  };

  const userTypeLabels = {
    buyer: 'Home Buyer',
    renter: 'Renter',
    landlord: 'Landlord',
    agent: 'Real Estate Agent',
  };

  return (
    <div className={`border rounded-lg p-6 ${typeColors[userType]}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          {profilePicture && (
            <img
              src={profilePicture}
              alt={name}
              className="w-16 h-16 rounded-full object-cover"
            />
          )}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold">{name}</h2>
              <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${verificationColors[verificationStatus]}`}>
                {verificationStatus === 'verified' && '✓ Verified'}
                {verificationStatus === 'pending' && '⏳ Pending'}
                {verificationStatus === 'unverified' && '○ Unverified'}
              </span>
            </div>
            <p className={`text-sm font-semibold ${typeTextColors[userType]} mb-2`}>
              {userTypeLabels[userType]}
            </p>
            <div className="space-y-1 text-sm text-gray-600">
              <p>📧 {email}</p>
              <p>📱 {phone}</p>
            </div>
          </div>
        </div>
      </div>

      {additionalInfo && Object.keys(additionalInfo).length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-300 grid grid-cols-2 gap-4">
          {Object.entries(additionalInfo).map(([key, value]) => (
            <div key={key}>
              <p className="text-xs text-gray-600 uppercase tracking-wide">{key}</p>
              <p className="text-sm font-semibold text-gray-900">
                {typeof value === 'number' ? value.toLocaleString() : value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserProfileHeader;
