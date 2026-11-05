# Tiny Tales Story Sprout

Act as a senior full-stack engineer specializing in Next.js, React, Tailwind CSS, and Vercel deployments. Build a modern web application designed for deployment on Vercel that functions as an automated AI video generator and management platform for my existing toddlers' YouTube channel.

Tech Stack & Architecture (Vercel-Optimized)

Framework: Next.js (App Router with Server Actions & API Routes compatible with Vercel Serverless Functions).

Styling: Tailwind CSS with Shadcn UI components for a modern, responsive UI.

Database/Storage: Integration-ready with Vercel Postgres/KV or Supabase for storing metadata, drafts, and scheduled videos.

External APIs: YouTube Data API v3 (OAuth 2.0), OpenAI/Anthropic (for toddler scripts & ideas), and visual/audio generation endpoints.

Key Features & Requirements

YouTube Channel Authentication:

OAuth 2.0 authentication workflow to securely connect my existing YouTube channel.

Manage token refresh and permissions smoothly using environment variables stored in Vercel.

Automated AI Video Generator (Toddler Content Focused):

Script & Idea Generator: Prompt interface tailored for age-appropriate toddler topics (e.g., phonics, nursery rhymes, counting 1 to 10, animal sounds, colorful animations).

Asset Orchestration: Form inputs to trigger text-to-speech voiceovers (soft, clear narrator tones), script generation, kid-friendly visual prompts, and automated subtitle generator.

Vertical Format: Generate/preview layouts in 9:16 aspect ratio optimized for YouTube Shorts.

Content Pipeline & Bulk Management:

In-app studio to preview generated scripts, edit voiceover text, adjust captions, and swap visuals before final output.

Bulk processing view to generate and review multiple video concepts in parallel.

Publishing Calendar & Direct Upload:

Content Library: Tabbed view for Drafts, Processing, Scheduled, and Published videos.

Visual Calendar: Drag-and-drop calendar interface to schedule publish times.

Auto-Publishing: Vercel Cron Jobs integration to trigger automatic uploads to YouTube via API at scheduled times.

Analytics Dashboard:

Fetch live channel metrics using YouTube Data API.

Display metric cards: Views (Today, Yesterday, Last 7 Days, Last 30 Days, Total), Subscriber Growth, Average Views per Video, and Top Performing Shorts.

Visual chart components (e.g., Recharts) for view trends and multi-channel performance comparisons.

Application Layout & Navigation

Build a clean, sidebar-navigated dashboard structure containing:

## Dashboard – Overview metrics, recent video performance, and quick-action buttons.

## Video Studio – Input forms for AI topic generation, script customization, and video rendering previews.

## Content Library – Grid layout of saved, rendering, and completed videos with edit actions.

## Publishing Calendar – Interactive scheduling calendar powered by Vercel Cron integration.

## Analytics – Deep-dive view performance graphs and channel metrics.

## Settings – API key management (YouTube Client ID/Secret, AI model API keys) and channel connections.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tiny-tales-story-sprout.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b8153a43-f590-4003-9fb1-2a49d303bc9e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
