---
title: 'How We Moved a Next.js App to a Separate NestJS API Without Stopping Bookings'
seoTitle: 'Next.js to NestJS Migration Without Stopping Bookings'
seoDescription: >-
  How we moved a live Next.js app with 131 API routes to a separate NestJS
  API, one area at a time, while it kept taking bookings. Steps and lessons.
excerpt: >-
  DayTourGuides started as one Next.js app with 131 API routes. Here is how we
  split it into a Next.js website and a NestJS API, one area at a time, while
  the live site kept taking bookings.
date: '2026-12-01'
category: development
categoryLabel: Development
image: /images/projects/daytourguides.webp
author: Tech Field Solution
authorRole: Software Development Team
authorImage: /images/team/team-1.webp
authorBio: >-
  Tech Field Solution is a software company in Kolkata building web platforms,
  mobile apps and APIs for clients in India and abroad.
readTime: 8 min read
tags:
  - Next.js
  - NestJS
  - Node.js
  - API Migration
  - Software Architecture
featured: true
---
[DayTourGuides](/projects/daytourguides) is a tour booking marketplace we build and look after. Travellers book guided day tours in Georgia, Armenia and Azerbaijan, in four languages, and local guides run their tours from their own dashboard. It went live in October 2025 and has taken more than 500 bookings.

We launched it as one Next.js app on purpose. The pages, the API and the background jobs lived in one codebase, which let us ship fast and change things quickly while the business found its feet. Once bookings grew, the next step was clear: give the server side its own home.

This post is our Next.js to NestJS migration, step by step: how we split the app into a Next.js website and a separate NestJS API, one area at a time, while the live site kept taking bookings. We will cover the method, the order we moved things in and why, how we kept it safe, and when we think a split like this is worth doing.

## Why split it

One app is the right choice for a launch. As a marketplace grows, a separate API starts to pay off:

- **Payments and accounts get their own place.** Bookings, payments and sign-in live behind a clear set of endpoints, with their own tests, away from the pages.
- **The website only shows things.** It no longer needs database access or any business secrets.
- **Each side ships on its own.** A change to a page does not redeploy the payment code, and the reverse.
- **New clients can plug in.** A mobile app or a partner integration can use the same API later.

By this point the app had 131 API routes, so there was plenty to move.

## Why we did not rewrite it

The tempting option is a fresh NestJS project and a new front end, built side by side and switched over in one go. Big rewrites are risky. The new version takes longer than planned, fixes to the old one have to be made twice, and the switch day carries all the risk at once.

So we did it step by step. Most of the work happened inside the existing app first, in small changes that each shipped on their own. Only when the code was already shaped like two systems did we move it.

## Step 1: Organise the app into modules

First we grouped the code into domain modules: tours, bookings, payments, users, content, SEO and so on. Each module got the same three layers:

- a **repository**, the only place that talks to the database
- a **service**, where the business rules live
- the route or page on top, which only calls the service

We went module by module until every module reached the database only through its repository. We also added a lint rule that blocks imports into a module's internals, so the structure stays in place as the team keeps working.

This is the step that makes everything after it easy. Once each area has one clear entry point, moving it to another service is mostly copying it across.

## Step 2: Write down the contract

Next, we described the boundary between the website and the server. For every endpoint we wrote a [Zod](https://zod.dev) schema saying what it accepts and what it returns. The server validates requests with these schemas, and the website checks responses with the same ones, so both sides get their TypeScript types from one place.

With the contract written down, the website and the API can never quietly disagree about the shape of the data.

## Step 3: Make the website call an API client

Then we added an API client layer to the website. Instead of calling the database code directly, a page asks the client for data, and the client makes an HTTP request.

We moved pages over a few at a time. Once no page reached into the server code any more, the split was already real inside one repository, and moving the server code out was straightforward.

## Step 4: Build the NestJS API, one area at a time

We started a new repository: NestJS on Fastify, MongoDB through Mongoose, Zod for validation. It uses the same controller, service and repository layers, so services moved across with very few changes.

The order mattered. We moved the simplest areas first and built up to the most important ones:

1. **The foundations:** health checks, settings, the database connection and one standard shape for every response and error.
2. **Public data:** tours, categories, reviews, blog posts, countries and the SEO data for each page.
3. **Page content:** the text for all seventeen pages, in every language.
4. **Redirects and email.**
5. **Sign-in:** sessions, sign-up with a one-time code, Google sign-in and password reset.
6. **Bookings and payments:** a traveller's bookings, PayPal checkout and webhooks, and the code the guide and traveller confirm when the rest is paid in cash on the day.
7. **Dashboards:** traveller accounts, the guide dashboard, and the admin and content tools.
8. **Uploads, translation and the sitemap.**
9. **Background work:** the blog scheduler, the Instagram sync and live chat over WebSockets.

Public data went first because it only reads. Payments came once sign-in was in place, because they depend on it. Background jobs and live chat went last because they run on their own schedule and keep connections open, so they need the most care when switching over.

Because steps 1 to 3 had done most of the groundwork, the move itself took about two weeks.

### Keeping both sides in step

Both repositories hold the same contract files, and a test in the website fails the build if the two copies ever differ. It is a simple setup that does the job: if a contract changes on one side, the other side has to change with it.

## Step 5: Test everything before it goes live

Every area was tested on staging before it went anywhere near real travellers:

- **Separate staging and production.** The website and the API each deploy on their own to both.
- **Automatic rollback.** If a new release does not come up healthy, the deploy rolls itself back.
- **Safe test bookings.** Staging is locked to test data and test payments, so a test booking can never touch real money.
- **Checks on every change.** Each push runs the type check, the tests and the build. The API has 62 test files, and they run without a database or network, so they are quick to run on every change.

This careful review on staging is what lets us roll the API out to the live site in stages, with travellers booking as normal throughout.

## The result

On the new setup:

- the website has **zero** API routes, down from 131
- the website needs **no** database access or business secrets
- bookings, payments, accounts and content all live in the API, behind one written contract, with tests
- the website and the API can each be released on their own

The live site has kept taking bookings the whole time.

## Should you split your Next.js app?

Not always. Next.js route handlers are a great fit for many projects, and splitting too early just gives you two things to deploy.

We would think about it when:

- the app takes payments or holds sensitive data, and you want that code away from the pages
- a second client is coming, such as a mobile app or a partner integration, that needs the same API
- background jobs, webhooks or WebSockets are growing alongside the pages
- different people work on the front end and the back end

If you do it, our advice is the same as what worked here. Organise the app into modules first, write the contract down, make the pages call an API client, then move one area at a time, simplest first. And keep staging well away from real money.

## Frequently asked questions

**How long does a Next.js to NestJS migration take?**

It depends on the size of the app. DayTourGuides had 131 API routes. Organising the code and writing the contracts took about a month, done alongside normal work, and moving the server code into NestJS took about two weeks after that.

**Will the website go down during the migration?**

No, not when it is done in stages. The live site keeps running on the existing app while each area is moved and tested on staging. Travellers on DayTourGuides kept booking the whole time.

**Do I need to rebuild my Next.js front end?**

No. The pages and design stay as they are. What changes is where a page gets its data: it calls the API through a client layer instead of reaching into the database.

**Why NestJS and not plain Express?**

NestJS gives a large API a fixed structure: modules, controllers, services, guards, scheduled jobs and WebSockets are all built in, so every area of the code looks the same. We run it on Fastify, which is fast and works well with NestJS.

**Can I keep my API inside Next.js instead?**

Yes. Next.js route handlers are a good fit for many apps. A separate API pays off when you take payments, need the same API for a mobile app, or run background jobs and live features alongside the site.

## Work with us

If you are planning a move like this, or need a team to build your API, see our [Node.js developers](/hire/nodejs-developers) and [Next.js developers](/hire/nextjs-developers) pages, or read the full [DayTourGuides case study](/projects/daytourguides). Or just [tell us about your project](/contact). After a free call we send a fixed quote.
