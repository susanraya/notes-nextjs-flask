# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| web-static-hosting | Next.js 15 static export on Amazon S3 + CloudFront | Static assets (HTML/JS/CSS) served over CDN | CDN-cached, effectively unlimited for single-user low traffic | dev |
| api-service | Flask 3.0 API | Python 3.12 (gunicorn) on a small AWS container/instance | Single small instance; idle for this product apart from health checks | dev |
| postgres-db | PostgreSQL 16 (Amazon RDS) | Managed PostgreSQL 16 | Smallest instance; provisioned but idle (no tables used) | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p9e14d6ba04f0.dshared.amplifyapp.local

**Backend URL:** https://9e14d6ba04f0.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_9e14d6ba04f0

**Version:** 547c7f08d394

**Commit:** `547c7f0`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_web_static_hosting["web-static-hosting<br/>Next.js 15 static export on Amazon S3 + CloudFront"]
  n_api_service["api-service<br/>Flask 3.0 API"]
  n_postgres_db["postgres-db<br/>PostgreSQL 16 (Amazon RDS)"]
  n_web_static_hosting -->|"HTTPS (health only)"| n_api_service
  n_api_service -->|"TCP/5432 (idle)"| n_postgres_db
```
<!-- sdlc:auto:end topology -->
