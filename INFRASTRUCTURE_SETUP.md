# KROS Automation Infrastructure Setup

## Prerequisites

- PostgreSQL 12+ database
- Redis 6+ cache
- Node.js 18+
- npm or yarn

## Database Setup

### 1. Install Prisma
The project now includes Prisma for database management.

### 2. Configure .env.local

Copy `.env.example` to `.env.local` and customize:

```bash
cp .env.example .env.local
```

Update critical values:
- `DATABASE_URL`: Your PostgreSQL connection string
- `REDIS_URL`: Your Redis connection string
- `JWT_SECRET`: Generate with `openssl rand -base64 32`
- `SENDGRID_API_KEY`: Your SendGrid API key
- `TWILIO_*`: Your Twilio credentials

### 3. Run Migrations

```bash
# Push schema to database
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate
```

### 4. Verify Database

```bash
# Open Prisma Studio to inspect data
npx prisma studio
```

## Redis & Job Queue Setup

### 1. Start Redis

```bash
# macOS with Homebrew
brew services start redis

# Docker
docker run -d -p 6379:6379 redis:latest

# Linux
sudo systemctl start redis-server
```

### 2. Verify Redis Connection

```bash
redis-cli ping
# Expected output: PONG
```

## Notification Services Configuration

### SendGrid (Email)

1. Create SendGrid account: https://sendgrid.com
2. Generate API key from dashboard
3. Add to `.env.local`:
   ```
   SENDGRID_API_KEY=SG.xxx...
   SENDGRID_FROM_EMAIL=noreply@yourdomain.com
   ```

### Twilio (SMS)

1. Create Twilio account: https://www.twilio.com
2. Get Account SID and Auth Token
3. Provision a phone number
4. Add to `.env.local`:
   ```
   TWILIO_ACCOUNT_SID=ACxxx...
   TWILIO_AUTH_TOKEN=xxx...
   TWILIO_PHONE_NUMBER=+254716123456
   ```

### Firebase (Push Notifications)

1. Create Firebase project: https://console.firebase.google.com
2. Download service account JSON
3. Add credentials to `.env.local`:
   ```
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----...
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
   ```

## Running the Application

### Development

```bash
# Install dependencies
npm install

# Start development server with automatic Prisma generation
npm run dev

# Server runs at http://localhost:3000
```

### Production

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Automation Scheduler

The automation scheduler runs automatically when the application starts. It processes jobs from the queue and executes scheduled automations.

### Monitoring Jobs

```bash
# Check pending jobs
curl http://localhost:3000/api/health

# View Redis data
redis-cli KEYS "bull:automation:*"
```

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js App                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  API Routes → Security → Automation Engine              │
│                ↓          ↓                              │
│              Database   Job Queue (Bull)                │
│                ↓          ↓                              │
│              Prisma    Redis                            │
│                ↓          ↓                              │
│            PostgreSQL  Queue Processors                 │
│                ↓          ↓                              │
│              Data      Notifications                    │
│                         Integrations                    │
│                         Reports                        │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## Key Files

- `prisma/schema.prisma` - Database schema
- `src/lib/db.ts` - Database client
- `src/lib/queue.ts` - Job queue setup
- `src/lib/notifications.ts` - Notification service
- `src/lib/integrations.ts` - External service integrations
- `src/lib/automation-engine.ts` - Automation logic
- `src/lib/scheduler.ts` - Job processors

## Troubleshooting

### Database Connection Issues

```bash
# Test connection
psql $DATABASE_URL -c "SELECT version();"

# Reset migrations (caution: deletes data)
npx prisma migrate reset
```

### Redis Connection Issues

```bash
# Test connection
redis-cli ping

# Check Redis memory
redis-cli info memory

# Flush all keys (caution: deletes all data)
redis-cli FLUSHALL
```

### Queue Not Processing

1. Check Redis is running
2. Verify `ENABLE_AUTOMATION_SCHEDULER=true` in `.env.local`
3. Check application logs for processor failures
4. Restart the application

## Next Steps

1. **Database**: Seed initial data for testing
2. **Notifications**: Connect real Twilio/SendGrid accounts
3. **Integrations**: Implement actual portal APIs
4. **Monitoring**: Set up error tracking (Sentry, LogRocket)
5. **Testing**: Add unit tests for automation logic
