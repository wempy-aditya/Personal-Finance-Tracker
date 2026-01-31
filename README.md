# 💰 Personal Finance & Budget Tracker

A simple and intuitive personal finance tracker designed for students and fresh graduates. Track your income, manage expenses, and understand your spending patterns.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20PostgreSQL-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8)

## 🎯 Project Philosophy

- **Simple but production-minded** - Clean architecture with real-world best practices
- **Problem-solving focused** - Solves actual pain points without feature bloat
- **Portfolio-ready** - Demonstrates full-stack development capabilities

## ✨ Features

### 🔐 Authentication

- User registration with email/password
- Secure login with Supabase Auth
- Protected routes with middleware
- Session management

### 💳 Transaction Management

- Add income and expense transactions
- Edit and delete transactions
- Categorize each transaction
- Add optional notes
- Date selection

### 🏷️ Category Management

- Create custom income categories
- Create custom expense categories
- User-specific categories
- Default categories auto-created on signup

### 📊 Dashboard & Analytics

- Monthly income summary
- Monthly expense summary
- Current balance calculation
- 6-month income vs expense chart (Recharts)
- Real-time updates

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Backend**: Supabase (PostgreSQL + Auth)
- **Charts**: Recharts
- **Deployment**: Vercel (recommended)

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- Supabase account ([Create one here](https://supabase.com))

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd personal-finance
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Supabase

**CRITICAL: Complete Supabase setup before running the app!**

See detailed instructions in **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**

Quick steps:

1. Create a Supabase project
2. Run `supabase/schema.sql` in Supabase SQL Editor
3. Disable email confirmation (for development)
4. Copy API credentials

### 4. Environment Variables

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

**How to get credentials:**

1. Go to Supabase Dashboard → Settings → API
2. Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
3. Copy **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
personal-finance/
├── app/
│   ├── (auth)/              # Auth route group
│   │   ├── login/           # Login page
│   │   ├── register/        # Register page
│   │   └── actions.js       # Server actions for auth
│   ├── auth/
│   │   └── callback/        # OAuth callback handler
│   ├── dashboard/           # Protected dashboard routes
│   │   ├── layout.js        # Dashboard layout with navbar
│   │   ├── page.js          # Dashboard home (summary)
│   │   ├── categories/      # Category management
│   │   └── transactions/    # Transaction management
│   ├── layout.js            # Root layout
│   ├── page.js              # Landing page
│   └── globals.css          # Global styles (Tailwind)
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── Navbar.jsx           # Navigation bar
│   ├── SummaryCard.jsx      # Dashboard summary cards
│   ├── TransactionTable.jsx # Transaction list table
│   ├── TransactionForm.jsx  # Add/Edit transaction form
│   └── IncomeExpenseChart.jsx # Recharts component
├── lib/
│   ├── utils.js             # Utility functions
│   └── supabase/
│       ├── client.js        # Browser Supabase client
│       ├── server.js        # Server Supabase client
│       └── middleware.js    # Auth middleware helper
├── supabase/
│   └── schema.sql           # Database schema & RLS policies
├── middleware.js            # Next.js middleware for auth
├── .env.local              # Environment variables (create this)
└── package.json
```

## 🗄️ Database Schema

### Categories Table

| Field      | Type      | Description             |
| ---------- | --------- | ----------------------- |
| id         | UUID      | Primary key             |
| user_id    | UUID      | Reference to auth.users |
| name       | TEXT      | Category name           |
| type       | TEXT      | 'income' or 'expense'   |
| created_at | TIMESTAMP | Auto-generated          |

### Transactions Table

| Field       | Type      | Description             |
| ----------- | --------- | ----------------------- |
| id          | UUID      | Primary key             |
| user_id     | UUID      | Reference to auth.users |
| category_id | UUID      | Reference to categories |
| amount      | NUMERIC   | Transaction amount      |
| type        | TEXT      | 'income' or 'expense'   |
| date        | DATE      | Transaction date        |
| note        | TEXT      | Optional note           |
| created_at  | TIMESTAMP | Auto-generated          |

**Security**: Row Level Security (RLS) enabled on all tables - users can only access their own data.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### Production Checklist

- [ ] Enable email confirmation in Supabase
- [ ] Configure email templates
- [ ] Set up custom domain
- [ ] Add Site URL in Supabase Auth settings
- [ ] Configure redirect URLs

## 📝 Usage

1. **Register** - Create account at `/register`
2. **Login** - Access at `/login`
3. **Dashboard** - View monthly summary and charts
4. **Add Categories** - Create custom categories at `/dashboard/categories`
5. **Add Transactions** - Record income/expenses at `/dashboard/transactions`
6. **Track Progress** - Monitor your finances on the dashboard

## 🎨 Design Decisions

- **Next.js App Router**: Modern server components for better performance
- **Supabase**: Managed PostgreSQL with built-in auth (no custom backend needed)
- **Tailwind CSS v4**: Utility-first styling with minimal configuration
- **shadcn/ui**: Pre-built accessible components
- **Row Level Security**: Database-level security for multi-tenant data isolation

## 🔮 Future Enhancements

- Export transactions to CSV
- Budget planning and alerts
- Dark mode
- Multiple currency support
- Advanced filtering and search
- Recurring transactions
- Mobile app (React Native)

## 📄 License

This is a portfolio project. Feel free to fork and customize for your own use.

## 👤 Author

Created as a portfolio project to demonstrate:

- Full-stack development with Next.js
- Database design and RLS policies
- Authentication implementation
- Clean code architecture
- Production-ready best practices

---

**⭐ If you found this helpful, please star the repository!**
