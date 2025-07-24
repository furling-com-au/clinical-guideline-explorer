# Clinical Guideline Explorer

An interactive web application that transforms static SA Health Patient Practice Guidelines (PPGs) into dynamic, mobile-optimized experiences for healthcare professionals.

## Features

- 🏥 Interactive clinical guidelines with calculators and decision trees
- 📱 Mobile-first responsive design
- 🔍 Search and filtering capabilities
- 📊 Visual flowcharts using Mermaid.js
- ⚡ Optimized for performance with Next.js 15
- 📈 Built-in analytics and performance monitoring

## Tech Stack

- **Framework**: Next.js 15.4.2 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1.11
- **Content**: MDX with React components
- **Icons**: Heroicons
- **Diagrams**: Mermaid.js
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd clinical-guideline-explorer

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build production application
npm run start        # Start production server
npm run lint         # Run ESLint checks
npm run test         # Run Jest test suite
npm run test:watch   # Run tests in watch mode
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── interactive/        # Calculators, decision trees, checklists
│   ├── layout/            # Navigation, table of contents
│   └── ui/                # Reusable UI components
├── content/
│   └── guidelines/        # MDX guideline files
├── lib/                   # Utilities and helpers
└── types/                 # TypeScript type definitions
```

## Content Management

Guidelines are written in MDX format with frontmatter:

```yaml
---
title: "Guideline Title"
summary: "Brief description"
tags: ["Emergency", "Pediatrics"]
lastUpdated: "2024-01-01"
version: "1.0"
category: "Emergency"
---
```

## Deployment

### Vercel Deployment

This application is optimized for Vercel deployment:

1. **Connect Repository**: Link your GitHub repository to Vercel
2. **Configure Domain**: Set up `ppg.justinwong.io` subdomain
3. **Environment Variables**: Vercel automatically provides analytics variables
4. **Deploy**: Automatic deployments on push to main branch

### Manual Deployment

```bash
# Build the application
npm run build

# Deploy to Vercel
npx vercel --prod
```

### Performance Features

- Static Site Generation (SSG) for optimal loading
- Image optimization with WebP/AVIF formats
- Bundle optimization with tree shaking
- Vercel Analytics and Speed Insights integration
- CDN distribution for global performance

## Development

### Adding New Guidelines

1. Create a new MDX file in `src/content/guidelines/`
2. Add appropriate frontmatter metadata
3. Use interactive components for calculators and decision trees
4. Test on mobile devices for responsive design

### Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm run test -- Calculator.test.tsx
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.