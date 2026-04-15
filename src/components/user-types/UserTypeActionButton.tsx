import React from 'react';

interface UserTypeActionButtonProps {
  userType: 'buyer' | 'renter' | 'landlord' | 'agent';
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

const UserTypeActionButton: React.FC<UserTypeActionButtonProps> = ({
  userType,
  label,
  icon,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
}) => {
  const typeColors = {
    buyer: {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondary: 'bg-blue-100 hover:bg-blue-200 text-blue-700',
      outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
    },
    renter: {
      primary: 'bg-green-600 hover:bg-green-700 text-white',
      secondary: 'bg-green-100 hover:bg-green-200 text-green-700',
      outline: 'border-2 border-green-600 text-green-600 hover:bg-green-50',
    },
    landlord: {
      primary: 'bg-orange-600 hover:bg-orange-700 text-white',
      secondary: 'bg-orange-100 hover:bg-orange-200 text-orange-700',
      outline: 'border-2 border-orange-600 text-orange-600 hover:bg-orange-50',
    },
    agent: {
      primary: 'bg-purple-600 hover:bg-purple-700 text-white',
      secondary: 'bg-purple-100 hover:bg-purple-200 text-purple-700',
      outline: 'border-2 border-purple-600 text-purple-600 hover:bg-purple-50',
    },
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
        sizes[size]
      } ${typeColors[userType][variant]} ${
        disabled || loading ? 'opacity-50 cursor-not-allowed' : ''
      } ${fullWidth ? 'w-full' : ''}`}
    >
      {loading && (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </button>
  );
};

export default UserTypeActionButton;
