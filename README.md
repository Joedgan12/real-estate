# KROS Real Estate Platform

A modern, feature-rich real estate platform built with **Next.js 14**, **React 18**, **TypeScript**, and **Tailwind CSS**. KROS provides secure property transactions with fraud detection, multi-stakeholder support, and comprehensive user management.

## 🚀 Features

### Core Features
- **Multi-User Platform**: Support for buyers, landlords, agents, renters, and service providers
- **Property Management**: Browse, search, and verify properties with fraud detection
- **Offer Management**: Create, track, and negotiate property offers
- **Authentication**: Secure login/signup with session management
- **Payment Integration**: Multiple payment methods (M-Pesa, Bank Transfer, Card)
- **Financial Tools**: Mortgage calculator, affordability calculator
- **Verification System**: Property fraud detection and verification reports
- **Dashboard**: Role-specific customizable dashboards

### User Types
1. **Buyers** - Discover properties, submit offers, track investments
2. **Landlords** - Manage properties, collect rent, screen tenants
3. **Agents** - List properties, manage leads, track commissions
4. **Renters** - Find rental properties, apply for apartments
5. **Service Providers** - Manage job requests, track earnings

## 📁 Project Structure

```
src/
├── app/                           # Next.js app router
│   ├── page.tsx                   # Home/Dashboard router
│   ├── layout.tsx                 # Root layout with providers
│   ├── login/page.tsx             # Authentication - Login
│   ├── signup/page.tsx            # Authentication - Signup
│   ├── properties/
│   │   ├── page.tsx               # Property search & discovery
│   │   └── [id]/page.tsx          # Property detail page
│   ├── calculator/page.tsx        # Financial calculator
│   ├── verification/[propertyId]/ # Property fraud verification
│   ├── offers/page.tsx            # Offer management
│   ├── checkout/page.tsx          # Payment checkout flow
│   ├── settings/page.tsx          # User preferences & profile
│   └── dashboard/
│       ├── buyer/page.tsx         # Buyer dashboard
│       ├── landlord/page.tsx      # Landlord dashboard
│       ├── agent/page.tsx         # Agent portal
│       ├── renter/page.tsx        # Renter dashboard
│       └── service_provider/      # Service provider portal
│
├── components/                    # Reusable React components
│   ├── Navbar.tsx                 # Navigation bar
│   ├── HeroSection.tsx            # Landing hero
│   ├── InstitutionalPillars.tsx   # Value propositions
│   ├── PortfolioPreview.tsx       # Portfolio showcase
│   ├── ArchitecturalSection.tsx   # Architecture info
│   ├── CTASection.tsx             # Call-to-action
│   └── Footer.tsx                 # Footer
│
├── lib/
│   ├── utils.ts                   # Utility functions (calculations, formatting)
│   └── AuthContext.tsx            # Authentication context & hooks
│
├── services/
│   └── api.ts                     # Mock API service layer
│
├── hooks/
│   └── index.ts                   # Custom React hooks
│
├── styles/
│   └── globals.css                # Global styles & Material Design 3 theme
│
└── public/                        # Static assets
    └── favicon.ico
```

## 🎨 Design System

### Material Design 3 Implementation
- **Color Palette**: Custom Material Design 3 colors in Tailwind theme
  - Primary: `#065F46` (Emerald)
  - Secondary: `#7C3AED` (Violet)
  - Tertiary: `#DC2626` (Red)
  - Surface: `#FFFBFE` (Near White)

- **Typography**:
  - Headlines: Noto Serif (serif headlines)
  - Body/Labels: Manrope (clean sans-serif)

- **Components**: All UI components use Tailwind CSS with Material Design principles
  - Custom utilities: `glass-panel`, `african-pattern`, `material-symbols`
  - Responsive design: Mobile-first approach

## 🔐 Authentication

### Features
- Email/password signup and login
- User type selection during signup
- Session persistence with localStorage
- Automatic redirect based on authentication status

### Demo Credentials
```
Email: demo@example.com
Password: password123
```

## 💰 Financial Features

### Calculator Page
- Real-time mortgage calculations
- Affordability ratio analysis
- Monthly cost breakdowns (rent, utilities, maintenance)
- Amortization schedule generation

### Payment Flow
- Multi-step checkout process
- Multiple payment methods
- Order summary and confirmation
- Transaction tracking

## 🔍 Core Pages

### Public Pages
- **Landing Page** (`/`) - Home with hero, pillars, portfolio, CTA
- **Login** (`/login`) - Authentication
- **Signup** (`/signup`) - User registration with type selection

### Property Pages
- **Search** (`/properties`) - Browse and filter properties
- **Detail** (`/properties/[id]`) - Property details with verification status
- **Verification** (`/verification/[propertyId]`) - Fraud detection report
- **Offers** (`/offers`) - Create and manage offers

### Dashboard Pages
- **Buyer** (`/dashboard/buyer`) - Investment tracking, offers, calculator
- **Landlord** (`/dashboard/landlord`) - Rent collection, maintenance, tenant screening
- **Agent** (`/dashboard/agent`) - Listings, deal pipeline, commissions
- **Renter** (`/dashboard/renter`) - Application tracking, saved properties
- **Service Provider** (`/dashboard/service_provider`) - Job management, ratings

### User Pages
- **Settings** (`/settings`) - Profile, notifications, security, privacy
- **Checkout** (`/checkout`) - Multi-step payment process
- **Calculator** (`/calculator`) - Financial planning tools

## 🛠️ Development

### Setup

1. **Install dependencies**
```bash
npm install
```

2. **Run development server**
```bash
npm run dev
```

3. **Build for production**
```bash
npm run build
npm run start
```

### Environment Variables
Currently using mock data. To integrate with real backend:
- Update `src/services/api.ts` with actual API endpoints
- Add environment variables for API base URL, keys, etc.

### Key Technologies
- **Framework**: Next.js 14.1.0
- **Runtime**: React 18.3.1 with TypeScript
- **Styling**: Tailwind CSS 3.4.1
- **State Management**: React Context API
- **Icons**: Material Symbols
- **Authentication**: Mock (ready for integration)

## 📊 API Service Layer

### Mock Implementation
All API calls are mocked in `src/services/api.ts` with realistic delays. Services include:

**Property Management**
- `getProperties()` - Property search with filters
- `getPropertyById()` - Detailed property info
- `getVerificationReport()` - Fraud detection results

**Offer Management**
- `getOffers()` - User's offers
- `createOffer()` - Submit new offer
- `updateOfferStatus()` - Accept/reject/counter

**User Management**
- `getUserProfile()` - Profile data
- `updateUserProfile()` - Update user info
- `getPaymentMethods()` - Payment options

**Job Management** (Service Providers)
- `getJobs()` - Available/assigned jobs
- `createJob()` - Create new job
- `updateJobStatus()` - Update progress

**Authentication**
- `login()` - User authentication
- `signup()` - New user registration

### Integration with Real Backend

To connect to actual APIs:

1. Update endpoint URLs in `src/services/api.ts`
2. Replace mock data with real API calls
3. Add error handling and retry logic
4. Update authentication with real JWT/session tokens
5. Add request/response validation

## 🔐 Security Features

### Implemented
- Secure password storage (mock)
- Session management with localStorage
- CORS-ready architecture
- Input validation on forms
- XSS protection (React automatic)

### Recommended for Production
- JWT token authentication
- HTTPS enforcement
- CSRF protection
- Rate limiting
- API key rotation
- Encrypted sensitive data
- Regular security audits

## 📱 Responsive Design

All pages are fully responsive:
- **Mobile**: 1 column, optimized touch targets
- **Tablet**: 2 columns, improved spacing
- **Desktop**: 3+ columns, full-featured layouts
- **Extra Wide**: Max-width constraints (7xl = 80rem)

## 🎯 Feature Roadmap

### Phase 1 (Current - MVP)
- ✅ Multi-page application structure
- ✅ User authentication & dashboards
- ✅ Property browsing & offers
- ✅ Payment checkout flow
- ✅ Financial calculators
- ✅ Fraud verification system

### Phase 2 (Planned)
- Real backend API integration
- WebSocket for real-time updates
- Advanced search filters & AI recommendations
- Document upload & e-signature
- SMS/Email notifications
- Analytics dashboard
- Mobile app (React Native)

### Phase 3 (Future)
- Blockchain title verification
- Advanced fraud detection ML
- Property marketplace (peer-to-peer)
- Integration with third-party services
- Internationalization (i18n)
- Multi-currency support

## 📞 Support

For issues or questions:
1. Check component files for inline documentation
2. Review utility functions in `src/lib/utils.ts`
3. Check API service documentation in `src/services/api.ts`
4. Review the comprehensive architecture documentation (provided separately)

## 📄 License

This project is part of the KROS platform. All rights reserved.

## 🤝 Contributing

1. Follow existing code style and patterns
2. Add TypeScript types for all functions
3. Update documentation for new features
4. Test responsive design on mobile/tablet/desktop
5. Keep components modular and reusable

---

**Built with ❤️ for Kenya's real estate market**

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
npm run build
npm start
```

## Design System

The project uses a custom Material Design 3-inspired color palette with:

- **Primary**: `#4d6453` (Institutional Green)
- **Surfaces**: Ranging from `#fcf9f5` (Light) to `#0e0e0c` (Dark)
- **Typography**: Noto Serif (Headlines) + Manrope (Body/Labels)
- **Icons**: Material Symbols Outlined

## Key Components

### Navbar
Fixed navigation with branding and account menu.

### Hero Section
Large eye-catching section with property hero image badge.

### Institutional Pillars
Three-column grid highlighting core value propositions.

### Portfolio Preview
Bento grid layout showcasing flagship properties.

### Architectural Section
Blueprint review mockup with interactive floor plan scrubber.

### CTA Section
Final call-to-action with dual buttons for lead generation.

## Configuration

### Tailwind Custom Colors

All custom colors are defined in `tailwind.config.ts`. Modify theme colors by updating the `colors` object.

### Remote Images

Remote images from `lh3.googleusercontent.com` are configured in `next.config.js`. Add additional domains as needed.

## Future Enhancements

- [ ] Add routing for portfolio details
- [ ] Implement investor login portal
- [ ] Add blockchain title verification UI
- [ ] Create property search/filter functionality
- [ ] Add contact form with backend integration
- [ ] Implement dark mode toggle persistence
- [ ] Add analytics tracking
- [ ] Create admin dashboard

## License

© 2024 KROS Institutional Real Estate. All rights reserved.
