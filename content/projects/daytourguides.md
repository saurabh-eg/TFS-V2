---
title: DayTourGuides
client: DayTourGuides
category: web
industry: Travel & Tourism
order: 1
featured: true
year: "2025"
duration: 5 months to launch, ongoing
liveUrl: https://www.daytourguides.com/
coverImage: /images/projects/daytourguides.webp
shortDescription: >-
  A tour booking marketplace in four languages where travellers book guided day
  tours in Georgia, Armenia and Azerbaijan, and local guides list and manage
  their own tours.
overview: >-
  DayTourGuides connects travellers with local guides for day tours across the
  Caucasus. Travellers find a tour, book it in their own language and pay
  online, either in full or with a 25% deposit. Guides and tour companies list
  their tours and run their bookings from their own dashboard. We started
  working with the founder in May 2025, the site went live in October 2025, and
  we have kept building it since.
challenge: |-
  Travellers landing in Tbilisi wanted to book a day trip to Kazbegi or Kakheti online, in their own language, from someone they could trust. Most local guides only had a WhatsApp number and a few photos.

  The founder wanted one place where guides list their tours, travellers book and pay safely, and a small team runs bookings, payouts and support without spreadsheets. Travellers come from many countries, so the site had to work in several languages and currencies from the start.
solution: |-
  We built the marketplace with Next.js. Travellers search tours by destination and category, see prices in their own currency, sign in with Google and book through PayPal. They can pay the full price, or pay 25% online and the rest in cash to the guide on the day. Both the traveller and the guide get a confirmation email, and travellers can chat with support live and leave a review after the tour. The whole site works in English, Russian, Hindi and Arabic.

  Guides and tour companies get their own dashboard: they list tours, upload documents for verification, manage bookings and track their payouts. The admin team runs bookings, payouts, users, reviews and content from one panel. Blog posts can be scheduled to publish on their own, content is translated with Google Cloud Translation, and the Instagram feed refreshes itself.

  In 2026, as the platform grew, we split it into two parts: the Next.js website and a separate NestJS API. We moved it over one area at a time, starting with the public pages, then sign-in, bookings and payments, and the dashboards last. On the new setup the website holds no database access or secrets, tests make sure the two sides stay in step, and staging and production are deployed separately, with an automatic rollback if a release fails. The new API runs on staging first, so the live site keeps taking bookings while each part is tested.
outcome: >-
  DayTourGuides has been live since October 2025 and has taken 500+ bookings
  across 36 tours. The new API architecture lets us add features without
  putting live bookings at risk, and we continue to develop the platform with
  the founder.
results:
  - metric: "500+"
    label: Tours booked
  - metric: "36"
    label: Tours listed
  - metric: "3"
    label: Countries covered
  - metric: "4"
    label: Site languages
technologies:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - NestJS
  - Fastify
  - MongoDB
  - PayPal
  - WebSockets
  - AWS S3
  - Google Cloud Translation
  - Resend
  - Cloudflare
  - Vitest
  - Playwright
features:
  - Tour search by destination and category
  - PayPal booking, in full or with a 25% deposit
  - Prices in the traveller's currency
  - Google sign-in
  - Confirmation emails for travellers and guides
  - Site in English, Russian, Hindi and Arabic
  - Live chat with support
  - Traveller reviews and ratings
  - Guide dashboard with document checks and payouts
  - Admin panel for bookings, payouts, users and content
  - Blog with scheduled publishing
  - Separate NestJS API with staging and production releases
gallery:
  - /images/projects/daytourguides-1.webp
  - /images/projects/daytourguides-2.webp
  - /images/projects/daytourguides-3.webp
testimonial:
  quote: >-
    Tech Field Solution built our whole marketplace, from bookings and payments to the guide dashboard. Travellers now book and pay for tours in their own language, and our guides manage everything in one place. The team understood what a tour business needs, and they still build new features for us.
  author: Christos Azoidis
  role: Founder, DayTourGuides
posts:
  - nextjs-to-nestjs-api-migration
faqs:
  - question: How long did it take to build DayTourGuides?
    answer: >-
      We started in May 2025 and the site went live in October 2025, about five
      months. We have kept building it since, including the move to a separate
      API in 2026.
  - question: Can travellers pay a deposit instead of the full price?
    answer: >-
      Yes. Travellers can pay the full price online, or pay 25% online through
      PayPal and the rest in cash to the guide on the day of the tour.
  - question: How does the site work in four languages?
    answer: >-
      Every tour, page and blog post is available in English, Russian, Hindi
      and Arabic, each on its own URL. Content is translated with Google Cloud
      Translation and can be edited by the team in the admin panel.
  - question: Why did you split the app into a website and an API?
    answer: >-
      The first version kept the website and the server code in one app. As
      the platform grew, we moved the server code into a separate NestJS API.
      It is safer, because the website no longer needs database access or secrets,
      and new features can be tested on staging before they reach live
      bookings.
  - question: How do guides join and get paid?
    answer: >-
      Guides and tour companies sign up, upload their documents for checking
      and list their tours. They manage bookings from their dashboard and can
      track their payouts there.
  - question: Can you build a tour or activity booking marketplace for us?
    answer: >-
      Yes. We build booking platforms for tour operators, activity providers
      and travel startups. After a free call we send a fixed quote with the
      scope and timeline.
seoTitle: Tour Booking Marketplace Development – DayTourGuides Case Study
seoDescription: >-
  How we built DayTourGuides, a tour booking marketplace in four languages for
  Georgia, Armenia and Azerbaijan, with PayPal deposits, guide dashboards and
  500+ bookings.
---
