# Localization SaaS - AI-Powered Content Localization for E-commerce

A modern, production-ready SaaS platform that helps e-commerce businesses localize their product descriptions and marketing copy to 90+ languages instantly using AI.

## 🌟 Features

- **90+ Languages** - Support for virtually every major market worldwide
- **AI-Powered** - Advanced language models understand cultural nuances, not just translation
- **Instant Results** - Get 3 culturally-adapted variations per language in seconds
- **SEO Optimized** - Automatic keyword research and optimization for each market
- **Cultural Adaptation** - Respects local preferences, sensitivities, and communication styles
- **Subscription Plans** - Free, Starter, Pro, and Enterprise tiers with flexible pricing
- **Professional Dashboard** - Manage projects, view history, track usage, and settings
- **Lemon Squeezy Integration** - Secure payment processing and subscription management

## 🚀 Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Next.js** - Full-stack framework with API routes
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - High-quality component library
- **Wouter** - Lightweight client-side routing

### Backend
- **Next.js API Routes** - Serverless backend
- **OpenAI API** - GPT-4 Turbo for localization engine
- **Lemon Squeezy** - Payment processing and subscriptions

### Database & Auth
- **Supabase** - PostgreSQL database with built-in authentication
- **Supabase Auth** - Secure user authentication
- **Row-Level Security** - Data privacy and security

## 📋 Prerequisites

- Node.js 18+ and npm/pnpm
- Supabase account
- OpenAI API key
- Lemon Squeezy account (for payments)

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
git clone <repository-url>
cd localization-saas
pnpm install
```

### 2. Database Setup

1. Create a Supabase project at https://supabase.com
2. Go to SQL Editor and run the `supabase_schema.sql` file
3. Copy your Supabase URL and Anon Key

### 3. Environment Variables

Create a `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Lemon Squeezy (server-side)
LEMON_SQUEEZY_STORE_ID=your_store_id
LEMON_SQUEEZY_API_KEY=your_api_key
LEMON_SQUEEZY_WEBHOOK_SECRET=your_webhook_secret
# Plan Variant IDs (from Lemon Squeezy)
LEMON_SQUEEZY_STARTER_MONTHLY_ID=
LEMON_SQUEEZY_STARTER_YEARLY_ID=
LEMON_SQUEEZY_PRO_MONTHLY_ID=
LEMON_SQUEEZY_PRO_YEARLY_ID=
LEMON_SQUEEZY_ENTERPRISE_ID=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
# Supabase Service Role (server-side, required for webhooks)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Run Development Server

```bash
pnpm dev
```

Visit http://localhost:3000

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── pricing/           # Pricing page
│   ├── login/             # Auth pages
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/               # Shadcn UI components
│   ├── DashboardLayout.tsx
│   ├── LocalizationForm.tsx
│   └── ...
├── contexts/             # React contexts
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── hooks/                # Custom hooks
│   ├── useAuth.ts
│   ├── useLocalization.ts
│   └── useSubscription.ts
├── lib/                  # Utility functions
│   ├── supabase.ts
│   ├── openai.ts
│   ├── lemon-squeezy.ts
│   ├── subscriptions.ts
│   └── errors.ts
└── styles/              # Global styles
```

## 🔐 Authentication

The app uses Supabase Auth with email/password authentication. Users can:
- Register with email and password
- Login securely
- Reset password
- Manage profile and settings

Protected routes automatically redirect unauthenticated users to login.

## 💰 Subscription Plans

| Plan | Price | Localizations/mo | Tokens/mo | Languages | Storage |
|------|-------|------------------|-----------|-----------|---------|
| Free | $0 | 5 | 100K | 5 | 1GB |
| Starter | $29 | 50 | 1M | 20 | 10GB |
| Pro | $99 | 500 | 10M | 90 | 100GB |
| Enterprise | Custom | Unlimited | Unlimited | 90 | Unlimited |

## 🤖 Localization Engine

The AI engine uses OpenAI's GPT-4 Turbo to:
1. Analyze your content and target market
2. Generate 3 distinct variations optimized for different approaches
3. Provide SEO keywords for each language
4. Include cultural notes and warnings
5. Ensure quality and relevance

### Supported Content Types
- Product descriptions
- Ad copy
- Email campaigns
- Social media posts
- Landing pages
- Blog posts
- And more...

## 📊 Dashboard Features

### Dashboard Home
- Overview statistics (total localizations, usage, languages)
- Current subscription status
- Quick access to main features

### Localization History
- Searchable table of all past localizations
- Filter by content type and date
- Download results
- View details

### Projects
- Organize localizations by project
- Create, edit, delete projects
- Track project statistics

### Subscription Management
- View current plan and features
- Upgrade or downgrade plan
- Billing history and invoices
- Usage tracking

### Account Settings
- Profile information
- API keys management
- Email notifications
- Security settings (password, 2FA)

## 🔌 API Endpoints

### Localization
- `POST /api/localize` - Create a localization job
- `GET /api/localization/:id` - Get localization details

### Subscription
- `GET /api/subscription` - Get current subscription
- `POST /api/subscription/upgrade` - Upgrade plan

### Webhooks
- `POST /api/webhooks/lemon-squeezy` - Handle payment events

## 🧪 Testing

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

```bash
vercel deploy
```

### Deploy to Other Platforms

The app is compatible with any Node.js hosting:
- AWS Amplify
- Netlify
- Railway
- Render
- DigitalOcean

## 📝 API Documentation

### POST /api/localize

Localize content to multiple languages.

**Request:**
```json
{
  "content": "Premium wireless headphones with noise cancellation",
  "contentType": "product_description",
  "languages": ["de", "fr", "es", "ja"],
  "projectId": "optional-project-id"
}
```

**Response:**
```json
{
  "id": "loc_123456",
  "status": "completed",
  "results": {
    "de": [
      {
        "variation": 1,
        "text": "...",
        "keywords": ["..."],
        "notes": "..."
      }
    ]
  }
}
```

## 🔒 Security

- **Encryption** - AES-256 encryption for sensitive data
- **Authentication** - Supabase Auth with secure sessions
- **Authorization** - Row-Level Security (RLS) on all tables
- **Input Validation** - Comprehensive input sanitization
- **Rate Limiting** - API rate limiting to prevent abuse
- **HTTPS** - All connections encrypted
- **GDPR Compliant** - Data privacy and user rights

## 📈 Performance

- **Code Splitting** - Automatic route-based code splitting
- **Image Optimization** - Next.js image optimization
- **Caching** - Strategic caching for API responses
- **Database Indexes** - Optimized queries with proper indexing
- **CDN** - Global content delivery network

## 🐛 Troubleshooting

### "Supabase connection failed"
- Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
- Ensure Supabase project is active
- Verify database schema is initialized

### "OpenAI API error"
- Check OPENAI_API_KEY is valid
- Ensure account has sufficient credits
- Verify API key has correct permissions

### "Localization failed"
- Check content length (max 5000 characters)
- Verify language codes are valid
- Check OpenAI API quota

## 📞 Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/yourusername/localization-saas/issues)
- Email: support@localization-saas.com
- Documentation: https://docs.localization-saas.com

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenAI for GPT-4 Turbo
- Supabase for database and auth
- Shadcn UI for beautiful components
- Tailwind CSS for styling
- Lemon Squeezy for payment processing

---

**Built with ❤️ by the Localization SaaS team**
