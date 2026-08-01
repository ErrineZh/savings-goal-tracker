# Savings Goal Tracker

<div align="center">

Bilingual personal finance planner for tracking current balance, income, expenses, savings targets, daily budget, projections, and transaction history.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-savings--goal--tracker-0f172a?style=for-the-badge)](https://savings-goal-tracker.vercel.app)
[![Vue 3](https://img.shields.io/badge/Vue%203-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Pinia](https://img.shields.io/badge/Pinia-facc15?style=for-the-badge&logo=vuedotjs&logoColor=111827)](https://pinia.vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

</div>

![Savings Goal Tracker preview](docs/preview.png)

## Overview

Savings Goal Tracker is a lightweight budgeting app for planning toward a target savings amount. It helps users understand how much they can spend before a deadline, how large the goal gap is, and how projected monthly balances change as income, expenses, and transactions are added.

The app supports English and Chinese, stores data locally in the browser, and includes import/export controls for moving saved planning data between devices.

## Highlights

- Current balance hero with animated money values
- Goal gap, progress, and daily spending limit calculations
- Regular income and fixed expense setup with monthly, yearly, and biweekly frequency handling
- Add income and expense transactions with categories and notes
- Monthly balance projection timeline
- Transaction history with delete controls
- English / Chinese language toggle persisted in `localStorage`
- Export and import saved tracker data as a JSON backup
- Responsive layout with mobile-friendly tabs for dense panels

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Vue 3 |
| State | Pinia |
| Build | Vite |
| Persistence | Browser `localStorage` |
| Internationalization | Local English and Chinese dictionaries |
| Styling | Custom CSS, responsive grid, mobile tabs |

## Demo

- Live site: [savings-goal-tracker.vercel.app](https://savings-goal-tracker.vercel.app)
- Repository: [github.com/ErrineZh/savings-goal-tracker](https://github.com/ErrineZh/savings-goal-tracker)

## How It Works

| Input | Used For |
| --- | --- |
| Current money | Starting balance before transactions |
| Regular income | Monthly projection and future balances |
| Fixed expenses | Monthly net income and spendability |
| Target savings | Progress and goal gap |
| Target date | Daily spending limit and planning urgency |
| Transactions | Income/spending history and live balance updates |

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```bash
http://localhost:5173
```

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/        Balance hero, setup panel, transactions, insights, projections
  composables/       Animated value helper
  i18n/              English and Chinese copy
  stores/            Pinia savings store and derived calculations
  utils/             Money formatting and categories
docs/
  preview.png        README preview image
```

## Data Privacy

All tracker data is stored locally in the user's browser. The deployed app does not send income, spending, or savings information to a backend service.
