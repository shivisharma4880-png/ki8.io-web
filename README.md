# Ki8.io Web Application

Modern React/Next.js frontend for Ki8.io - The Machine-Code Trust Layer.

## Features

- **Interactive Homepage** - Showcase use cases and interactive QR code demo
- **Role-Based Landing Pages** - Dedicated pages for Partner, Ops, Customer Support, and Admin
- **Partner Dashboard** - Comprehensive dashboard with:
  - QR code generation
  - Asset tracking and management
  - Geo-location map visualization
  - Scan history timeline
  - API performance metrics and trust scores

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Maps**: Leaflet / React-Leaflet
- **Charts**: Recharts
- **QR Codes**: qrcode.react
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd web
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
web/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (marketing)/       # Marketing pages
│   │   └── dashboard/         # Dashboard pages
│   ├── components/            # React components
│   │   ├── ui/                # Base UI components
│   │   ├── layout/            # Layout components
│   │   ├── home/              # Homepage components
│   │   ├── dashboard/         # Dashboard components
│   │   └── shared/            # Shared components
│   ├── lib/                   # Utilities and services
│   │   ├── api/              # API integration layer
│   │   └── hooks/            # Custom React hooks
│   └── types/                 # TypeScript types
```

## API Integration

The application includes a complete API integration layer ready for backend connection:

- `lib/api/client.ts` - API client setup
- `lib/api/assets.ts` - Asset management API
- `lib/api/scans.ts` - Scan tracking API
- `lib/api/qr.ts` - QR code generation API
- `lib/api/dashboard.ts` - Dashboard statistics API

Currently using mock data for development. To connect to a real backend:

1. Update `NEXT_PUBLIC_API_URL` environment variable
2. Replace mock functions in API files with real API calls
3. Add authentication headers as needed

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# WhatsApp chatbot for consignment queries (country code + number, no + or spaces)
# Example: 919876543210 for India
NEXT_PUBLIC_WHATSAPP_NUMBER=1234567890
```

## License

Proprietary - Ki8.io
