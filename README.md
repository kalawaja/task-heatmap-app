# Task Heatmap App

A Next.js app that visualizes your daily task completion as a year-long heatmap. Track tasks by day and see at a glance how consistent you are over time.

## Features

### Monthly heatmap layout

- The heatmap is split into **12 monthly sections**, one per month.
- Each day is a **perfect square cell**, so the grid stays readable and consistent on any screen size.
- Monthly sections make it easy to see which months were strong and which need attention.

### Completion-based coloring

- Each day is colored by **how many tasks you completed** that day:
  - **No tasks** → light/empty
  - **0% completed** → red
  - **1–49%** → orange
  - **50%** → yellow
  - **51–99%** → green
  - **100%** → dark green
- A **Less … More** legend at the bottom of the page shows these levels. Use the **“Learn how we count contributions”** link (opens in a new tab) for a full explanation and the exact formula.

### Today’s stats

- A **“Today”** section shows your progress for the current day: total tasks, completed count, and a progress bar.
- This gives you a quick summary without opening the day.

### Responsive design

- The heatmap is **fully responsive** and works on mobile and desktop. Layout and day cells scale so the experience stays clear on small and large screens.

---

## How to use

### Interacting with the heatmap

- **Click a day** to open a detail view: see all tasks for that day, add new tasks, and mark tasks complete or delete them.
- **Understand the colors**: use the Less … More legend to see what each shade means. Darker green = more tasks completed that day; red = no tasks done.
- **Navigate between years**: use the year selector to switch the heatmap to a different year (when available).

### Monthly sections

- The year is shown in **monthly blocks**. This helps you spot patterns (e.g. busy months vs. lighter ones) and see task completion over the full year at a glance.

### Today’s summary and indicators

- **Today’s stats** show how many tasks you have and how many are done, plus a visual progress bar.
- The **progress bar** reflects the same completion rate as the heatmap (completed ÷ total). Use it with the heatmap colors to understand what “good” looks like for a day.

---

## Getting started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Edit the app by modifying `app/page.tsx`; the page updates as you save.

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## Deploy on Vercel

Deploy with the [Vercel Platform](https://vercel.com/new). See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.
