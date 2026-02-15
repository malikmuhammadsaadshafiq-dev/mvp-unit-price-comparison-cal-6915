<div align="center">

# Unit Price Comparison Calculator

**Compare product prices across different package sizes and units to instantly find the best value while shopping**

![React Native](https://img.shields.io/badge/React%20Native-333?style=flat-square) ![React Native Vision Camera](https://img.shields.io/badge/React%20Native%20Vision%20Camera-333?style=flat-square) ![AsyncStorage](https://img.shields.io/badge/AsyncStorage-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Mobile%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-9%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Impossible to mentally calculate if 250g for $4.50 is better than 400g for $6.99 when standing in grocery aisles

## Who Is This For?

Budget-conscious shoppers, bulk buyers, grocery savers


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Barcode scanner for instant product entry with unit auto-detection**
- **Smart unit conversion (oz/lb, ml/L) with per-unit price calculation**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React Native | Core dependency |
| React Native Vision Camera | Core dependency |
| AsyncStorage | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- Expo Go app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-unit-price-comparison-cal.git
cd mvp-unit-price-comparison-cal
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npx expo start
```

4. Scan the QR code with Expo Go (Android) or Camera app (iOS)

## Usage Guide

### Core Workflows

**1. Barcode scanner for instant product entry with unit auto-detection**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Smart unit conversion (oz/lb, ml/L) with per-unit price calculation**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ⚠️ Needs attention |
| Has demo data | ⚠️ Needs attention |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ⚠️ Needs attention |
| Has search/filter | ⚠️ Needs attention |
| Has tab navigation | ⚠️ Needs attention |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 9/14**

## Project Structure

```
├── App.tsx                # Entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── assets/               # Images & fonts
└── src/
    ├── components/       # Reusable UI components
    ├── screens/          # App screens
    └── utils/            # Helper functions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
