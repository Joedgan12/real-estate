import React from 'react';
import UserTypeStatCard from './UserTypeStatCard';

interface BuyerDashboardWidgetsProps {
  activeOffers: number;
  propertiesSaved: number;
  preApprovalStatus: string;
  approximateBudget: number;
}

export const BuyerDashboardWidgets: React.FC<BuyerDashboardWidgetsProps> = ({
  activeOffers,
  propertiesSaved,
  preApprovalStatus,
  approximateBudget,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <UserTypeStatCard
        userType="buyer"
        label="Active Offers"
        value={activeOffers}
        icon="🏷️"
        statusColor="blue"
      />
      <UserTypeStatCard
        userType="buyer"
        label="Saved Properties"
        value={propertiesSaved}
        icon="💾"
        statusColor="green"
      />
      <UserTypeStatCard
        userType="buyer"
        label="Pre-Approval Status"
        value={preApprovalStatus}
        icon="✓"
        statusColor="green"
      />
      <UserTypeStatCard
        userType="buyer"
        label="Approx. Budget"
        value={`KES ${approximateBudget.toLocaleString()}`}
        icon="💰"
        statusColor="orange"
      />
    </div>
  );
};

interface RenterDashboardWidgetsProps {
  activeApplications: number;
  propertyViews: number;
  favoritedProperties: number;
  monthlyBudget: number;
}

export const RenterDashboardWidgets: React.FC<RenterDashboardWidgetsProps> = ({
  activeApplications,
  propertyViews,
  favoritedProperties,
  monthlyBudget,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <UserTypeStatCard
        userType="renter"
        label="Active Applications"
        value={activeApplications}
        icon="📋"
        statusColor="green"
      />
      <UserTypeStatCard
        userType="renter"
        label="Properties Viewed"
        value={propertyViews}
        icon="👁️"
        statusColor="blue"
      />
      <UserTypeStatCard
        userType="renter"
        label="Favorited"
        value={favoritedProperties}
        icon="❤️"
        statusColor="red"
      />
      <UserTypeStatCard
        userType="renter"
        label="Monthly Budget"
        value={`KES ${monthlyBudget.toLocaleString()}`}
        icon="💵"
        statusColor="orange"
      />
    </div>
  );
};

interface LandlordDashboardWidgetsProps {
  totalProperties: number;
  occupancyRate: number;
  monthlyCollections: number;
  maintenanceRequests: number;
}

export const LandlordDashboardWidgets: React.FC<LandlordDashboardWidgetsProps> = ({
  totalProperties,
  occupancyRate,
  monthlyCollections,
  maintenanceRequests,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <UserTypeStatCard
        userType="landlord"
        label="Total Properties"
        value={totalProperties}
        icon="🏢"
        statusColor="orange"
      />
      <UserTypeStatCard
        userType="landlord"
        label="Occupancy Rate"
        value={`${occupancyRate}%`}
        icon="📊"
        statusColor="green"
        trend={{ direction: 'up', percentage: 5 }}
      />
      <UserTypeStatCard
        userType="landlord"
        label="Monthly Collections"
        value={`KES ${monthlyCollections.toLocaleString()}`}
        icon="💰"
        statusColor="green"
      />
      <UserTypeStatCard
        userType="landlord"
        label="Maintenance Requests"
        value={maintenanceRequests}
        icon="🔧"
        statusColor={maintenanceRequests > 5 ? 'red' : 'orange'}
      />
    </div>
  );
};

interface AgentDashboardWidgetsProps {
  activeListings: number;
  monthlyTransactions: number;
  monthlyRevenue: number;
  pendingCommissions: number;
}

export const AgentDashboardWidgets: React.FC<AgentDashboardWidgetsProps> = ({
  activeListings,
  monthlyTransactions,
  monthlyRevenue,
  pendingCommissions,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <UserTypeStatCard
        userType="agent"
        label="Active Listings"
        value={activeListings}
        icon="📍"
        statusColor="purple"
      />
      <UserTypeStatCard
        userType="agent"
        label="Monthly Transactions"
        value={monthlyTransactions}
        icon="📈"
        statusColor="green"
        trend={{ direction: 'up', percentage: 12 }}
      />
      <UserTypeStatCard
        userType="agent"
        label="Monthly Revenue"
        value={`KES ${monthlyRevenue.toLocaleString()}`}
        icon="💎"
        statusColor="green"
      />
      <UserTypeStatCard
        userType="agent"
        label="Pending Commissions"
        value={`KES ${pendingCommissions.toLocaleString()}`}
        icon="⏳"
        statusColor="orange"
      />
    </div>
  );
};
