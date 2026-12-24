
# Sujal Yadav — Developer Portfolio

![Sujal Yadav Portfolio](./src/app/opengraph-image.png)

A modern, responsive personal portfolio showcasing my projects, technical skills, and expertise in full-stack web development.

Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion, with a focus on performance, accessibility, security, search engine optimization, and maintainable architecture.

## Live Demo

**[Visit My Portfolio](https://sujalyadav-portfolio.vercel.app/)**

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Features

### User Interface

- Modern dark-themed design with custom visual elements.
- Fully responsive layouts across desktop, tablet, and mobile devices.
- Smooth animations and transitions using Framer Motion.
- Interactive project and technical skills sections.
- Smooth section navigation and mobile-friendly navigation menu.
- Accessible interface with semantic HTML and accessible icon labels.

### Backend and Contact Form

- Next.js Route Handler for contact form submissions.
- Email delivery using Resend.
- Server-side input validation.
- Loading, success, and error feedback.
- Rate limit cooldown timer.
- Form data preservation when submissions fail.

### Security

- Cloudflare Turnstile for bot protection.
- Server-side verification of Turnstile tokens.
- Distributed rate limiting using Upstash Redis.
- Sliding window rate limit of five requests per ten minutes per IP address.
- Secure environment variable management.
- Server-side error handling and input length restrictions.

### Search Engine Optimization

- Next.js Metadata API.
- Canonical URL configuration.
- Open Graph and Twitter card metadata.
- Custom social sharing images and favicon.
- XML sitemap and robots.txt.
- JSON-LD structured data using Schema.org.
- Google Search Console ownership verification.
- Successful sitemap submission.

## Performance

Lighthouse mobile audit results recorded on December 24, 2026:

| Category | Score |
|----------|-------|
| Performance | 97/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

These scores represent a specific Lighthouse audit and may vary depending on network conditions, device performance, and browser environment.

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── opengraph-image.png
│   ├── twitter-image.png
│   ├── robots.ts
│   └── sitemap.ts
│
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Skills.css
│   ├── Skills.tsx
│   └── StructuredData.tsx
│
└── lib/
    ├── ratelimit.ts
    ├── redis.ts
    └── site.ts
```

### Architecture

- **app/** — Application entry points, layouts, metadata, SEO resources, and API routes.
- **components/** — Modular UI components and structured data.
- **lib/** — Shared utilities, Redis configuration, rate limiting, and centralized site configuration.

## Contact Form Architecture

```mermaid
flowchart TD
    A[Contact Form] --> B[Cloudflare Turnstile]
    B --> C[Next.js Contact API]
    C --> D[Upstash Redis Rate Limiting]
    D --> E[Server-side Input Validation]
    E --> F[Turnstile Token Verification]
    F --> G[Resend Email Service]
    G --> H[Response to Client]
```

The contact form uses server-side validation, bot protection, and distributed rate limiting to reduce spam and abusive submissions.

## Getting Started

### Prerequisites

- Node.js compatible with the project's Next.js version
- npm
- Git

### Installation

Clone this repository using its GitHub clone URL.

Navigate to the project directory:

```bash
cd sujal-portfolio
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_contact_email

NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key
TURNSTILE_SECRET_KEY=your_turnstile_secret_key

UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
```

Obtain the required credentials from:

- [Resend](https://resend.com/)
- [Cloudflare Turnstile](https://www.cloudflare.com/application-services/products/turnstile/)
- [Upstash](https://upstash.com/)

Configure the Turnstile widget for the appropriate hostname and ensure the Resend sender and recipient configuration meets the account's email delivery requirements.

Never commit `.env.local` or private API credentials to version control.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Code Quality

Run ESLint:

```bash
npx eslint .
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Deployment

The application is deployed on Vercel with GitHub integration.

- Production hosting on Vercel.
- Automated deployments from the connected GitHub repository.
- Environment variables managed through the Vercel dashboard.
- HTTPS-enabled production website.
- Statically prerendered homepage and dynamic contact API.

## Author

**Sujal Yadav**

Full Stack Developer specializing in React.js, Next.js, and MERN stack development.

- [Portfolio](https://sujalyadav-portfolio.vercel.app/)
- [GitHub](https://github.com/29sujal)
- [LinkedIn](https://www.linkedin.com/in/sujal-yadav-7547b4252)
- [LeetCode](https://leetcode.com/u/Sujal290)
- [HackerRank](https://www.hackerrank.com/profile/sujalyadav915)

## Acknowledgements

Built using Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and modern web development tools.

---

Designed and developed by Sujal Yadav.
