---
title: WorkSani
client: WorkSani
category: web
industry: Home Services
order: 6
featured: false
year: "2025"
duration: ""
# worksani.com did not respond on 2026-11-27; add the link back once the site is online.
liveUrl: ""
coverImage: /images/projects/worksani.webp
shortDescription: >-
  A home-services marketplace for Georgia where homeowners post jobs, verified
  local professionals bid on them, and both sides chat in real time.
overview: >-
  WorkSani connects homeowners in Georgia with local professionals for
  plumbing, painting, electrical work, renovation, cleaning and more. Customers
  post a project with its budget, suppliers send bids, and the customer picks
  the right specialist, then chats with them and leaves a review when the job
  is done.
challenge: |-
  Finding a reliable tradesperson usually means phone calls and word of mouth, with no way to compare prices or check past work.

  The client needed a two-sided marketplace that works for both groups: simple project posting for homeowners, and a fair, paid bidding system for suppliers. It also needed tools to keep quality and trust high, and it had to work in Georgian, English and Russian.
solution: |-
  We built a React and Vite front end on a Node.js, Express and MongoDB API. Customers post projects and receive bids. Suppliers pay a small bid fee from a prepaid balance, and both sides have a wallet.

  Real-time chat over Socket.IO supports image sharing, and the admin team can review flagged messages. Suppliers get public profiles with galleries and reviews, a directory with featured suppliers, and a verification process run by admins.

  The admin panel covers users, projects, reviews, wallets, supplier verification, support chat, site appearance and content, and translations for all three languages. Uploads go to Cloudinary, and the API uses JWT authentication and rate limiting.
outcome: >-
  WorkSani launched as a complete two-sided marketplace, with customer and
  supplier journeys, payments by balance, real-time messaging and a full admin
  panel in three languages.
results:
  - metric: "3"
    label: Languages (Georgian, English, Russian)
  - metric: "2"
    label: Sides of the marketplace (customers, suppliers)
technologies:
  - React
  - Vite
  - Tailwind CSS
  - Node.js
  - Express
  - MongoDB
  - Socket.IO
  - JWT
  - Cloudinary
features:
  - Project posting with budget, and bidding by verified suppliers
  - Supplier bid balance and customer and supplier wallets
  - Real-time chat with image sharing and flagged-message review
  - Supplier profiles, galleries, reviews and a featured-supplier directory
  - Admin panel for users, projects, wallets, verification and support chat
  - Georgian, English and Russian, with translations editable by admins
gallery: []
seoTitle: WorkSani – Home Services Marketplace Case Study
seoDescription: >-
  How we built WorkSani, a home-services marketplace for Georgia with project
  bidding, supplier wallets, real-time chat and a three-language admin panel.
---
