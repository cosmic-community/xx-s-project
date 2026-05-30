# XX's Project

![App Preview](https://imgix.cosmicjs.com/0d803c20-5c21-11f1-ba46-4feeec079fc7-autopilot-photo-1518770660439-4636190af475-1780143245492.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive content website powered by [Cosmic](https://www.cosmicjs.com). XX's Project displays blog posts organized by categories, with clean typography, smooth interactions, and a delightful reading experience.

## Features

- 📝 **Posts** — Browse all blog posts with featured images and rich content
- 🏷️ **Categories** — Filter and explore posts by category
- 🎨 **Modern UI** — Clean, responsive design built with Tailwind CSS
- ⚡ **Fast & Optimized** — Server Components, image optimization via imgix, and SEO-friendly markup
- 📱 **Mobile-First** — Looks great on every screen size
- 🔍 **Dynamic Routing** — Dedicated pages for posts and categories

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a1ad4732f83f89252e6e4a1&clone_repository=6a1ad5032f83f89252e6e4d4)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: 123"

### Code Generation Prompt

> Build a Next.js application for a website called "XX's Project". The content is managed in Cosmic CMS with the following object types: posts, categories. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: 123

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account and bucket

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (provided automatically when cloning):

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with connected categories
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const posts = response.objects

// Fetch a single post by slug
const post = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)
```

## Cosmic CMS Integration

This app uses two object types from your Cosmic bucket:

- **Posts** (`posts`) — with `content`, `featured_image`, and `category` metafields
- **Categories** (`categories`) — with a `description` metafield

Connected objects (a post's category) are fetched using the `depth` parameter so nested data is available directly. Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Set build command to `bun run build`
3. Add environment variables
4. Deploy

For production, set the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables in your hosting platform's dashboard.
<!-- README_END -->