---
title: Best Practices for API Design
excerpt: >-
  Master the principles of designing scalable and maintainable APIs for your
  applications.
date: '2026-05-11'
category: development
categoryLabel: Development
image: /images/projects/project-2.webp
author: Tech Field Solution
authorRole: Software Development Team
authorImage: /images/team/team-1.webp
authorBio: >-
  Tech Field Solution is a software company in Kolkata building custom web and
  mobile apps for businesses across India.
readTime: 10 min read
tags:
  - api
  - rest
  - backend
  - design-patterns
featured: false
---
## Why API Design Matters More Than Code Quality

An API that works is not the same as an API that is well designed. Poor API design — inconsistent naming, missing error codes, unpredictable behaviour — can cost development teams months of debugging, client integrations, and migration work. Good API design becomes a product asset that makes your platform easy to integrate with and extend.

Whether you are building a REST API for a mobile app, a GraphQL layer for a React frontend, or internal microservices for a B2B SaaS platform, the principles in this guide apply universally.

## 1. Use Consistent Naming Conventions

The most common source of confusion in APIs is inconsistent naming. Pick one convention and apply it everywhere:

- **REST endpoints**: kebab-case for URLs (/user-profiles, not /userProfiles or /UserProfiles)
- **JSON field names**: camelCase (userId, createdAt)
- **Query parameters**: snake_case (page_size, sort_by)

Your API should feel like it was designed by one person, not assembled from six different teams' preferences.

## 2. Version Your API from Day One

Never deploy a public or semi-public API without versioning. The most common approaches:

- **URL path versioning**: /api/v1/users, /api/v2/users — explicit, easy to test in a browser
- **Header versioning**: Accept: application/vnd.api+json;version=2 — cleaner URLs but harder to test

For most Indian SaaS companies and mobile apps, URL versioning is the right choice. It is predictable, cacheable, and logs cleanly. Add versioning before your first production consumer, not after.

## 3. Return Meaningful HTTP Status Codes

HTTP status codes exist for a reason. Use them correctly:

- **200 OK**: Request succeeded
- **201 Created**: Resource created (return the new resource in the body)
- **400 Bad Request**: Client sent invalid data (include details in the response body)
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: Authenticated but not permitted to this resource
- **404 Not Found**: Resource does not exist
- **422 Unprocessable Entity**: Request is valid but fails business logic validation
- **429 Too Many Requests**: Rate limit exceeded (include Retry-After header)
- **500 Internal Server Error**: Unexpected server error (never return the actual exception to clients)

A common mistake: returning 200 OK with an error message in the body. This breaks client error handling because clients must parse the body to discover the failure.

## 4. Design Error Responses Carefully

Clients need to handle errors programmatically. Your error response format must be consistent, machine-readable, and human-readable.

A good error response structure:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The email field is required.",
    "field": "email"
  }
}
```

Include a code field that clients can programmatically switch on. Include a message field for logging. For validation errors, specify which field failed.

## 5. Implement Pagination for All List Endpoints

Never return unbounded lists. An endpoint returning all users works fine in development and crashes in production when the database has 50,000 rows.

**Cursor-based pagination** (for large, frequently updated datasets):

```json
{
  "items": [...],
  "cursor": "eyJpZCI6MjU2fQ==",
  "hasMore": true
}
```

**Offset-based pagination** (for smaller, static datasets):

```json
{
  "items": [...],
  "total": 1240,
  "page": 3,
  "pageSize": 20
}
```

Always document the maximum pageSize your API supports.

## 6. Secure Your API Properly

Authentication and authorisation are non-negotiable:

- **Use JWT or OAuth 2.0** for authentication. Never build your own auth system.
- **Validate all inputs server-side**. Never trust client-side validation alone.
- **Rate limiting**: Apply limits per IP and per authenticated user. Return 429 with a Retry-After header.
- **CORS**: Configure it explicitly. Access-Control-Allow-Origin: * is appropriate only for truly public APIs.
- **HTTPS only**: Redirect HTTP to HTTPS. Never transmit credentials or tokens over HTTP.
- **Secrets management**: Store API keys and DB connection strings in environment variables, never in code.

## 7. Document Your API

An undocumented API is an incomplete API. The gold standard is an OpenAPI (Swagger) specification that:

- Describes every endpoint, parameter, and response structure
- Can generate interactive documentation (Swagger UI, Redoc)
- Can auto-generate client SDKs in multiple languages
- Can be imported into Postman for testing

For internal APIs at Indian startups where time is limited, even a simple Markdown document with example requests and responses is dramatically better than nothing.

## 8. Design for Idempotency

POST requests create resources. If a client retries a POST due to a network timeout, it may create duplicate resources. Design sensitive endpoints to be idempotent using an Idempotency-Key header:

The server should return the result of the first request if it receives the same idempotency key twice, without creating a duplicate record. This is critical for payment processing, email sending, and any other non-reversible operation.

## 9. Implement Request Logging and Monitoring

Every API request should be logged with:

- Timestamp, method, path, status code, response time
- Client IP and authenticated user ID
- Request ID (generate one per request; include it in the response as X-Request-ID)

Set up alerting for elevated error rates (>1% 5xx responses) and increased latency (>500ms average). Tools like Datadog, New Relic, or even simple CloudWatch dashboards give you this visibility.

## 10. Design with Mobile Clients in Mind

Indian mobile apps make API calls on 4G networks with variable latency. Design your API with this in mind:

- **Minimise round trips**: If a mobile screen needs data from three endpoints, consider creating a composite endpoint that returns all three in one call
- **Field selection**: Support a fields parameter so mobile clients can request only the fields they need
- **Compression**: Enable gzip compression for response bodies over 1KB
- **Offline support**: Design APIs so mobile apps can queue actions taken offline and replay them when connectivity returns

## Frequently Asked Questions

### Q: REST vs GraphQL — which should I choose?
For most Indian startups and SMBs: REST. GraphQL adds complexity that pays off when you have many different client types (mobile, web, third-party) all needing different data shapes from the same underlying data. Start with REST, add GraphQL only when you have a demonstrated need for it.

### Q: How do I handle breaking changes to an existing API?
Version your API (/v2), announce the change with a deprecation timeline of at least 6 months, support both versions in parallel, and send email reminders to active API consumers before sunsetting the old version.

### Q: What tools should I use to test my API?
Postman for manual testing and documentation, Jest or Vitest with Supertest for automated integration testing, k6 or Locust for load testing. All three are essential before a production launch.

### Q: Should I build a public API for my SaaS product?
A public API dramatically expands your integration ecosystem and can become a significant revenue driver. Plan for it from the beginning even if you do not launch it immediately. The architectural decisions you make early determine how expensive it is to add a public API later.

### Q: How do I handle API keys securely for third-party integrations?
Store API keys in environment variables (never in code or version control). Rotate keys regularly. Use separate keys for development, staging, and production environments. Implement key scoping so each key has only the minimum permissions it needs.
