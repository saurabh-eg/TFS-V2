---
title: Doctor Help
client: Doctor Help
category: mobile
industry: Healthcare
order: 3
featured: true
year: "2026"
duration: 10 weeks to launch, ongoing
liveUrl: https://play.google.com/store/apps/details?id=com.doctorhelp.app
coverImage: /images/projects/doctorhelp.webp
shortDescription: >-
  An Android app for Forbesganj, Bihar: book doctors and lab tests with home
  sample collection, pay online, get a token and find blood donors.
overview: >-
  Doctor Help is a healthcare app for Forbesganj, Bihar. Patients book verified
  doctors and lab tests, pay in the app, get a token number and reminders, and
  can find blood donors for free. Doctors and labs run their side from the same
  app, and the client's team manages everything from a web admin dashboard. We
  delivered the first working version in about ten weeks and still build new
  features for it.
challenge: |-
  Patients in Forbesganj had to travel to a clinic and wait without knowing when they would be seen, and a lab test usually meant another trip. Finding blood in an emergency meant calling around.

  The client wanted one app for all of it: verified doctors and labs, online payment, a token system, home sample collection and a free blood donor list. It also had to meet Google Play's and the payment gateway's rules from day one.
solution: |-
  We built one React Native (Expo) app with separate spaces for patients, doctors and labs, a web admin dashboard for the client's team, and a Node.js and Express back end on MongoDB. Sign-in is by phone number and OTP only, with no passwords anywhere.

  Patients search doctors by specialisation and rating, see how many places are left in each session, and see the full price (consultation fee, service fee and any discount) before paying. Once the payment is confirmed they get a token number. For lab tests they pick a lab, choose tests, book a home collection slot and upload a prescription, then read the report in the app. The blood donor list is free: patients filter by blood group and call donors directly, and anyone can join, pause or update their donor details.

  Doctors upload documents for verification, set their weekly sessions and how many patients each can take, and track appointments and earnings. Labs register with their certificates, manage their test catalogue and move each order through clear steps, from collector assigned to report uploaded.

  Behind the scenes, double bookings are blocked at the database level, lab orders can only move to the next allowed step, payment notifications from Cashfree are signature-checked, each booking keeps the price that applied when it was made, and every admin action is logged. Reminders arrive as push notifications, and screens update live without refreshing.
outcome: >-
  Doctor Help is live on Google Play with 15+ verified doctors and 2 partner
  labs in Forbesganj. Version 1.1 added clearer pricing, token numbers and
  doctor availability, and we keep adding features with the client.
results:
  - metric: "100+"
    label: Downloads on Google Play
  - metric: "150+"
    label: Patients registered
  - metric: "15+"
    label: Verified doctors
  - metric: "80+"
    label: Bookings (doctors and lab tests)
technologies:
  - React Native
  - Expo
  - Expo Router
  - TypeScript
  - Zustand
  - TanStack Query
  - Node.js
  - Express
  - MongoDB
  - React
  - Vite
  - Tailwind CSS
  - Cashfree
  - Firebase Cloud Messaging
  - Cloudinary
  - Azure
features:
  - Android app on Google Play
  - Phone and OTP sign-in, no passwords
  - Doctor search by specialisation and rating
  - In-clinic booking with places left per session
  - Price breakdown before payment
  - Token number after payment
  - Lab tests with home sample collection
  - Prescription upload and reports in the app
  - Free blood donor search by blood group
  - Doctor verification and lab approval
  - Doctor availability, appointments and earnings
  - Lab catalogue and order tracking
  - Web admin dashboard with refunds and audit log
  - Push notifications and live updates
gallery:
  - /images/projects/doctorhelp-1.webp
  - /images/projects/doctorhelp-2.webp
testimonial:
  quote: >-
    We started in February and by April the app was working. Now patients here book doctors and lab tests from their phone instead of waiting at the clinic. The Tech Field Solution team was patient with all my changes. Really happy with their work.
  author: Shashwat Kumar
  role: Founder, Doctor Help
faqs:
  - question: How long did it take to build Doctor Help?
    answer: >-
      Work started in February 2026 and the first working version was ready in
      April 2026, about ten weeks. We have kept adding features since then,
      including clearer pricing, token numbers and doctor availability in
      version 1.1.
  - question: What technology is the Doctor Help app built with?
    answer: >-
      The app is built with React Native and Expo, the back end with Node.js,
      Express and MongoDB, and the admin dashboard with React. Payments run
      through Cashfree and push notifications through Firebase.
  - question: Can the same app run on iPhone?
    answer: >-
      Yes. React Native builds Android and iOS from one codebase. Doctor Help
      is published on Google Play today, and an iOS version can be released
      from the same code.
  - question: How are doctors and labs verified?
    answer: >-
      Doctors upload their documents and labs upload their registration and
      other certificates. The client's team checks them in the admin dashboard
      before anyone is listed in the app.
  - question: How do patients pay and get a token?
    answer: >-
      Patients see the full price, including the service fee and any discount,
      and pay online. Once the payment is confirmed the app gives them a token
      number for their visit.
  - question: Can you build a similar app for my clinic, lab or city?
    answer: >-
      Yes. We build booking apps for clinics, labs and healthcare startups.
      After a free call we send a fixed quote with the scope and timeline.
seoTitle: Doctor Help – Doctor & Lab Booking App Case Study
seoDescription: >-
  How we built Doctor Help, a React Native app in Forbesganj, Bihar for booking
  doctors and lab tests with home collection, online payment, tokens and a free
  blood donor list.
---
