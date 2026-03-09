# EQFIDERE Global Exchange Platform

A professional financial markets and exchange technology platform built with Next.js 14, featuring real-time market data, trading infrastructure, and capital markets solutions.

## 🚀 Features

- **Full-Stack Next.js 14** with App Router
- **Authentication** with NextAuth.js
- **Database** SQLite with Prisma ORM
- **Payment Integration** Stripe subscriptions
- **Internationalization** 20 languages supported
- **Admin Dashboard** User and subscription management
- **User Dashboard** Account and subscription overview
- **Responsive Design** Mobile-first approach
- **TypeScript** Full type safety
- **TailwindCSS** Modern styling

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Stripe account (for payments)

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd eqfidere
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `STRIPE_SECRET_KEY`: From Stripe Dashboard
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: From Stripe Dashboard
- `STRIPE_WEBHOOK_SECRET`: From Stripe webhook setup

4. **Set up the database**
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Schema

The application uses SQLite with the following tables:
- **User** - User accounts and authentication
- **Subscription** - User subscription plans
- **Payment** - Payment transactions
- **MarketProduct** - Market products and services
- **AdminLog** - Admin activity logs

## 🔐 Default Admin Credentials

```
Email: admin@eqfidere.com
Password: @Abc123456
```

**⚠️ Important: Change these credentials in production!**

## 💳 Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Create three subscription products:
   - **Starter Plan** - $19/month
   - **Professional Plan** - $49/month
   - **Enterprise Plan** - $99/month
3. Copy the Price IDs and add them to `.env`
4. Set up webhook endpoint at `/api/stripe/webhook`
5. Add webhook secret to `.env`

## 🌍 Supported Languages

English, Spanish, French, German, Italian, Portuguese, Dutch, Russian, Chinese, Japanese, Korean, Arabic, Hindi, Urdu, Turkish, Indonesian, Thai, Vietnamese, Polish, Swedish

## 📁 Project Structure

```
eqfidere/
├── app/
│   ├── [locale]/          # Internationalized pages
│   │   ├── page.tsx       # Home page
│   │   ├── markets/       # Markets page
│   │   ├── services/      # Services page
│   │   ├── pricing/       # Pricing page
│   │   ├── dashboard/     # User dashboard
│   │   └── admin/         # Admin dashboard
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication
│   │   ├── stripe/        # Stripe integration
│   │   ├── user/          # User endpoints
│   │   └── admin/         # Admin endpoints
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ...
├── lib/                   # Utilities
│   ├── prisma.ts
│   ├── auth.ts
│   ├── stripe.ts
│   └── i18n.ts
├── prisma/                # Database
│   ├── schema.prisma
│   └── seed.ts
├── messages/              # Translations
│   └── en.json
└── public/                # Static files
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Build the production version:
```bash
npm run build
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio

## 🔒 Security

- Passwords hashed with bcrypt
- JWT-based authentication
- Role-based access control
- Protected API routes
- Stripe webhook validation

## 🎨 Color Scheme

- **Primary**: #003A8F (Exchange Blue)
- **Secondary**: #0F172A (Deep Market Blue)
- **Accent**: #F59E0B (Capital Markets Gold)
- **Highlight**: #06B6D4 (Financial Cyan)

## 📄 License

This project is proprietary software. All rights reserved.

## 🤝 Support

For support, email support@eqfidere.com or visit our contact page.

## 🙏 Acknowledgments

- Inspired by TMX Group (tmx.com)
- Built with Next.js, React, and modern web technologies
- UI components styled with TailwindCSS

---

**EQFIDERE** - Global Capital Markets & Exchange Technology Platform
© 2026 EQFIDERE. All rights reserved.
