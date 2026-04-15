# User Type Components Documentation

This directory contains reusable components specifically designed for each user type in the KROS real estate platform: **Buyer**, **Renter**, **Landlord**, and **Agent**.

## 📁 Component Structure

```
src/components/user-types/
├── UserTypeCard.tsx              # User type selection card
├── UserProfileHeader.tsx         # User profile header with verification status
├── UserTypeStatCard.tsx          # Statistics/KPI cards
├── UserTypeActionButton.tsx      # User-type specific action buttons
├── DashboardQuickAccess.tsx      # Quick action panel
├── DashboardWidgets.tsx          # Dashboard widgets for each user type
├── ActivityTimeline.tsx          # Activity/timeline component
├── UserTypeForms.tsx             # User-type specific forms
└── index.ts                      # Component exports
```

## 🎨 Components

### 1. **UserTypeCard**
Displays information about each user type for selection/onboarding.

```tsx
import { UserTypeCard } from '@/components/user-types';

<UserTypeCard
  type="buyer"
  title="Home Buyer"
  description="Find and purchase your dream property safely"
  icon="🏠"
  features={['Fraud verified properties', 'Fair price comparison', 'Financing help']}
  onSelect={() => selectUserType('buyer')}
  isSelected={selectedType === 'buyer'}
/>
```

### 2. **UserProfileHeader**
Shows user profile information with verification status.

```tsx
import { UserProfileHeader } from '@/components/user-types';

<UserProfileHeader
  userType="buyer"
  name="John Kimani"
  email="john@example.com"
  phone="+254 701 234 567"
  verificationStatus="verified"
  additionalInfo={{
    'Properties Viewed': 24,
    'Active Offers': 2,
  }}
/>
```

### 3. **UserTypeStatCard**
Displays individual statistics/KPI cards.

```tsx
import { UserTypeStatCard } from '@/components/user-types';

<UserTypeStatCard
  userType="agent"
  label="Monthly Revenue"
  value="KES 1,116,000"
  icon="💎"
  statusColor="green"
  trend={{ direction: 'up', percentage: 12 }}
/>
```

### 4. **UserTypeActionButton**
User-type themed action buttons.

```tsx
import { UserTypeActionButton } from '@/components/user-types';

<UserTypeActionButton
  userType="buyer"
  label="Make an Offer"
  onClick={handleMakeOffer}
  variant="primary"
  size="md"
  loading={isLoading}
/>
```

### 5. **DashboardQuickAccess**
Quick action panel for common tasks.

```tsx
import { DashboardQuickAccess } from '@/components/user-types';

<DashboardQuickAccess
  userType="landlord"
  actions={[
    { id: '1', label: 'Add Property', icon: '🏠', onClick: () => {} },
    { id: '2', label: 'Manage Tenants', icon: '👥', onClick: () => {} },
  ]}
/>
```

### 6. **Dashboard Widgets**
Pre-built dashboard stat cards for each user type.

```tsx
import {
  BuyerDashboardWidgets,
  RenterDashboardWidgets,
  LandlordDashboardWidgets,
  AgentDashboardWidgets,
} from '@/components/user-types';

// For Buyers
<BuyerDashboardWidgets
  activeOffers={2}
  propertiesSaved={15}
  preApprovalStatus="Approved"
  approximateBudget={75000000}
/>

// For Landlords
<LandlordDashboardWidgets
  totalProperties={12}
  occupancyRate={92}
  monthlyCollections={450000}
  maintenanceRequests={3}
/>
```

### 7. **ActivityTimeline**
Displays recent activity for the user.

```tsx
import { ActivityTimeline } from '@/components/user-types';

<ActivityTimeline
  userType="agent"
  activities={[
    {
      id: '1',
      type: 'transaction',
      title: 'New offer received',
      description: 'Westlands Penthouse - KES 85,000,000',
      timestamp: new Date(),
      icon: '📨',
    },
  ]}
  onActivityClick={(activity) => handleActivityClick(activity)}
/>
```

### 8. **User Type Forms**
Pre-built signup and form components for each user type.

```tsx
import {
  BuyerSignupForm,
  RenterSignupForm,
  LandlordSignupForm,
  AgentSignupForm,
} from '@/components/user-types';

<BuyerSignupForm
  onSubmit={handleBuyerSignup}
  isLoading={isLoading}
/>
```

## 🎯 Context & Hooks

### UserTypeContext
Manages global user type state.

```tsx
'use client';

import { UserTypeProvider } from '@/context/UserTypeContext';

export default function RootLayout({ children }) {
  return (
    <UserTypeProvider>
      {children}
    </UserTypeProvider>
  );
}
```

### User Type Hooks
Convenient hooks for accessing user type information.

```tsx
import {
  useBuyer,
  useRenter,
  useLandlord,
  useAgent,
  useIsUserTypeSelected,
  useUserTypeLabel,
  useUserTypeColor,
} from '@/hooks';

function MyComponent() {
  const { isBuyer, isAuthenticated } = useBuyer();
  const { userType } = useUserType();
  const label = useUserTypeLabel(); // "Home Buyer", "Renter", etc.
  const colors = useUserTypeColor(); // { bg: 'bg-blue-50', ... }

  return (
    {isBuyer && <div>Show buyer-specific content</div>}
  );
}
```

## 🎨 Color Scheme

Each user type has consistent colors throughout the app:

| User Type | Primary Color | Tailwind Classes |
|-----------|---------------|------------------|
| **Buyer** | Blue | `blue-50`, `blue-200`, `blue-600`, `blue-700` |
| **Renter** | Green | `green-50`, `green-200`, `green-600`, `green-700` |
| **Landlord** | Orange | `orange-50`, `orange-200`, `orange-600`, `orange-700` |
| **Agent** | Purple | `purple-50`, `purple-200`, `purple-600`, `purple-700` |

## 📊 Props Reference

### UserTypeCard Props
- `type`: 'buyer' \| 'renter' \| 'landlord' \| 'agent'
- `title`: string
- `description`: string
- `icon`: React.ReactNode
- `features`: string[]
- `onSelect?`: () => void
- `isSelected?`: boolean

### UserProfileHeader Props
- `userType`: 'buyer' \| 'renter' \| 'landlord' \| 'agent'
- `name`: string
- `email`: string
- `phone`: string
- `verificationStatus`: 'verified' \| 'pending' \| 'unverified'
- `profilePicture?`: string
- `additionalInfo?`: Record<string, string \| number>

### UserTypeStatCard Props
- `userType`: 'buyer' \| 'renter' \| 'landlord' \| 'agent'
- `label`: string
- `value`: string \| number
- `icon`: React.ReactNode
- `statusColor?`: 'green' \| 'orange' \| 'red' \| 'blue' \| 'gray'
- `trend?`: { direction: 'up' \| 'down' \| 'stable'; percentage: number }
- `onClick?`: () => void

### UserTypeActionButton Props
- `userType`: 'buyer' \| 'renter' \| 'landlord' \| 'agent'
- `label`: string
- `icon?`: React.ReactNode
- `onClick`: () => void
- `variant?`: 'primary' \| 'secondary' \| 'outline'
- `size?`: 'sm' \| 'md' \| 'lg'
- `disabled?`: boolean
- `loading?`: boolean
- `fullWidth?`: boolean

## 🚀 Usage Examples

### Complete Buyer Dashboard
```tsx
import {
  UserProfileHeader,
  BuyerDashboardWidgets,
  DashboardQuickAccess,
  ActivityTimeline,
} from '@/components/user-types';
import { useBuyer } from '@/hooks';

export default function BuyerDashboard() {
  const { isBuyer } = useBuyer();
  
  if (!isBuyer) return <div>Not accessible</div>;

  return (
    <div className="space-y-6">
      <UserProfileHeader
        userType="buyer"
        name="John Kimani"
        email="john@example.com"
        phone="+254 701 234 567"
        verificationStatus="verified"
      />
      
      <BuyerDashboardWidgets
        activeOffers={2}
        propertiesSaved={15}
        preApprovalStatus="Approved"
        approximateBudget={75000000}
      />
      
      <DashboardQuickAccess
        userType="buyer"
        actions={[
          { id: '1', label: 'Search Properties', icon: '🔍', onClick: () => {} },
          { id: '2', label: 'My Offers', icon: '📝', onClick: () => {} },
        ]}
      />
      
      <ActivityTimeline userType="buyer" activities={activities} />
    </div>
  );
}
```

## 🔄 Integration with Context

To use the user type system across your app:

1. **Wrap your app with UserTypeProvider** in `layout.tsx`
2. **Use hooks to access user type information** in any component
3. **Components automatically style** based on user type color scheme

## 📝 Notes

- All components are fully typed with TypeScript
- Components use Tailwind CSS for styling
- Color schemes are consistent across all components
- Forms include built-in validation structure
- Components are optimized for both mobile and desktop views
