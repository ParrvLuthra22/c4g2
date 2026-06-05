# Dermatologist Funnel Starter Kit

A high-converting, fully integrated sales funnel and starter kit built specifically for dermatologists and medical clinics. This project provides a complete end-to-end solution for customer acquisition, featuring a modern landing page, seamless payment integration, and a sleek user interface.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) (via AWS RDS)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Payments:** [PhonePe Payment Gateway](https://developer.phonepe.com/)

## 📂 Project Structure

```text
├── app/                  # Next.js App Router (Pages, Layouts, API routes)
│   ├── api/              # API Endpoints (e.g., PhonePe webhook/initiate)
│   └── derma-kit/        # Main funnel pages (Checkout, Success, Failure)
├── components/           # Reusable React components
│   ├── derma-kit/        # Funnel-specific components
│   ├── sections/         # Landing page building blocks (Hero, Pricing, etc.)
│   └── ui/               # Core UI elements (Buttons, Timers, Reveal fx)
├── lib/                  # Utilities, Prisma client, PhonePe helper
├── prisma/               # Database schema and migrations
└── public/               # Static assets
```

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/CoolCliQ/cc-medical.git
cd cc-medical
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Setup

Copy the example environment file and fill in your details:

```bash
cp .env.example .env
```

Ensure you set up:
- `DATABASE_URL`: Your PostgreSQL connection string.
- PhonePe credentials (`PHONEPE_ENV`, `MERCHANT_ID`, `SALT_KEY`, etc.)
- Application URLs and Product configurations.

### 4. Database Setup

Push the Prisma schema to your database to create the necessary tables:

```bash
npx prisma db push
# or to run migrations
npx prisma migrate dev
```

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the combined landing page and funnel.

## 💳 Payment Integration (PhonePe)

This kit comes pre-integrated with PhonePe for India-based payments processing. The integration logic is housed in:
- `lib/phonepe.ts`: Core cryptographic and payload helper functions.
- `app/api/derma-kit/payment/initiate/route.ts`: Starts the PhonePe transaction.
- `app/api/derma-kit/payment/status/route.ts`: Validates status on redirect.
- `app/api/derma-kit/payment/webhook/route.ts`: Server-to-server (S2S) webhook validation.

To test payments locally, ensure you use the `UAT` environment variables and a tool like [ngrok](https://ngrok.com/) to expose your local server for processing webhooks.

## 📄 License

Proprietary / Custom License - Not for unauthorized distribution.
