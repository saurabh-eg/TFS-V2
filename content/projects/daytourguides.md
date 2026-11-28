---
title: DayTourGuides
client: DayTourGuides
category: web
industry: Travel & Tourism
order: 1
featured: true
year: "2025"
duration: Ongoing
liveUrl: https://www.daytourguides.com/
coverImage: /images/projects/daytourguides.webp
shortDescription: >-
  A multilingual marketplace for guided day tours across Georgia, Armenia,
  Türkiye and Azerbaijan, with online booking, payments and dashboards for
  travellers, guides and admins.
overview: >-
  DayTourGuides connects travellers with local guides for day tours and
  experiences across the Caucasus. Travellers search tours by destination and
  category, book and pay online, and receive an instant digital voucher. Local
  guides and tour companies sign up, list their own tours and manage bookings
  from their own dashboard.
challenge: |-
  The platform had to serve three groups at once: travellers looking for trustworthy tours in four countries, guides who list and manage their own tours, and an operations team running bookings, payments and support.

  It also had to work in several languages and currencies, and compete in search for tour keywords against large travel marketplaces.
solution: |-
  We built a Next.js web app and a separate NestJS API on MongoDB. The site is translated into English, Russian, Hindi and Arabic, and shows prices in several currencies.

  Bookings are paid through PayPal and confirmed with instant vouchers. Role-based dashboards give travellers, guides and admins their own tools, with live chat over WebSockets, file uploads to S3, a blog and CMS, admin-managed redirects and scheduled background jobs.

  The code is covered by unit and end-to-end tests, and deploys to separate staging and production environments behind Cloudflare.
outcome: >-
  DayTourGuides is live and taking bookings, with tours rated by travellers on
  the site. We continue to develop the platform and run its SEO.
results:
  - metric: "36"
    label: Tours listed
  - metric: "4"
    label: Countries covered
  - metric: "4"
    label: Site languages
  - metric: "3"
    label: Dashboards (traveller, guide, admin)
technologies:
  - Next.js
  - React
  - TypeScript
  - NestJS
  - MongoDB
  - PayPal
  - WebSockets
  - AWS S3
  - Tailwind CSS
  - Playwright
  - Cloudflare
features:
  - Tour search by destination and category
  - Online booking with PayPal and instant digital vouchers
  - Guide and tour-company sign-up with their own dashboard
  - Traveller reviews and ratings
  - Four languages and multiple currencies
  - Live chat over WebSockets
  - Blog, CMS and admin-managed SEO redirects
gallery:
  - /images/projects/daytourguides-1.webp
  - /images/projects/daytourguides-2.webp
  - /images/projects/daytourguides-3.webp
seoTitle: DayTourGuides – Tour Booking Marketplace Case Study
seoDescription: >-
  How we built DayTourGuides, a multilingual tour marketplace for Georgia,
  Armenia, Türkiye and Azerbaijan with PayPal booking, guide dashboards and live
  chat.
---
