<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Cloudflare Pages
- Netlify

## Decision Outcome

Chosen option: AWS, because Platform-standard cloud. Static SPA on S3+CloudFront gives cheap, reliable hosting for occasional single-user visits; the Flask API and RDS run on minimal tiers.

## Consequences

A static-only app could run on even cheaper hosting, but AWS keeps the product on the standard platform with near-zero cost at this traffic level.
<!-- sdlc:auto:end adr -->