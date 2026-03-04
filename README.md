# Angular Temperature Converter

Simple Angular application built with standalone components and reactive forms.

## Features

- Convert values between Celsius, Fahrenheit, and Kelvin.
- Reactive form with validation (required fields and numeric input pattern).
- Rounded output to 2 decimal places.
- Unit tests for business logic and component behavior.
- English user interface.

## Tech Stack

- Angular 18 (standalone)
- TypeScript
- SCSS
- Jasmine + Karma

## Run Locally

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm start
```

Open `http://localhost:4200`.

## Tests

Run unit tests:

```bash
npm test
```

Note: tests run with Karma using a bundled headless Chromium provided by `puppeteer`.
You do not need to install system Chrome manually.

## Build

Create production build:

```bash
npm run build
```

## Project Structure

- `src/app/features/converter` — converter UI (form + result rendering)
- `src/app/core/temperature.service.ts` — conversion formulas
- `src/app/app.component.*` — root shell and integration

## What would I build now with Angular?

I would build a **Personal Learning Dashboard**:

- A planner to organize weekly study goals.
- A progress tracker for courses, books, and practice sessions.
- A habit heatmap to visualize consistency.
- Notes and quick reflections per learning block.

Why this project:

- It is practical and personally useful every day.
- It scales well from MVP to advanced features (authentication, charts, cloud sync).
- It is perfect to practice Angular fundamentals and next-level concepts:
	- forms and validation,
	- reusable standalone components,
	- state handling,
	- data persistence,
	- route guards and user workflows.
