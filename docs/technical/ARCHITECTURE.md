# Technical Architecture

## CyberSA Learning Suite — System Design

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Web App   │  │  Mobile App │  │   Admin     │  │   Cyber Range       │ │
│  │  (Next.js)  │  │  (React     │  │   Dashboard │  │   Terminal          │ │
│  │             │  │   Native)   │  │   (React)   │  │   (ttyd/Guac)       │ │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│         │                │                │                   │            │
│         └────────────────┴────────────────┘                   │            │
│                          │                                    │            │
│                          ▼                                    ▼            │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │                      API GATEWAY (Kong/Nginx)                        │  │
│  │  • Rate limiting • Auth (JWT) • SSL termination • Load balancing     │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
└────────────────────────────────────┼──────────────────────────────────────┘
                                     │
┌────────────────────────────────────┼──────────────────────────────────────┐
│                         SERVICE LAYER                                     │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │           CORE SERVICES          │                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │   Auth      │  │   User      │  │  Learning   │  │ Assessment │ │  │
│  │  │  Service    │  │  Service    │  │   Engine    │  │  Service   │ │  │
│  │  │  (JWT/SSO)  │  │  (RBAC)     │  │  (LMS Core) │  │ (Quiz/Lab) │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │  Progress   │  │ Certificate │  │ Compliance  │  │  Content   │ │  │
│  │  │  Tracking   │  │   Engine    │  │  Reporting  │  │  Delivery  │ │  │
│  │  │             │  │  (PDF Gen)  │  │  (POPIA)    │  │  (Video)   │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │         CYBER RANGE SERVICES     │                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │   Lab       │  │  Scenario   │  │   Scoring   │  │  Session   │ │  │
│  │  │Orchestration│  │   Engine    │  │   Engine    │  │  Manager   │ │  │
│  │  │ (Proxmox)   │  │             │  │             │  │            │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │         SERVICES LAYER           │                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │  Workshop   │  │  Phishing   │  │  Tabletop   │  │  Booking   │ │  │
│  │  │   Manager   │  │   Campaign  │  │   Exercise  │  │  System    │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
└────────────────────────────────────┼──────────────────────────────────────┘
                                     │
┌────────────────────────────────────┼──────────────────────────────────────┐
│                         DATA LAYER                                      │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │         PRIMARY DATABASE         │                                   │  │
│  │  ┌─────────────────────────────────────────────────────────────┐   │  │
│  │  │              PostgreSQL (Primary)                            │   │  │
│  │  │  • Tenants • Users • Enrollments • Completions              │   │  │
│  │  │  • Assessments • Certificates • Compliance Records           │   │  │
│  │  └─────────────────────────────────────────────────────────────┘   │  │
│  │  ┌─────────────────────────────────────────────────────────────┐   │  │
│  │  │              Redis (Cache + Sessions)                        │   │  │
│  │  │  • Session store • Leaderboards • Real-time stats            │   │  │
│  │  └─────────────────────────────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │         SECONDARY STORES         │                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │   MongoDB   │  │   S3/MinIO  │  │  Elasticsearch│  │  Kafka    │ │  │
│  │  │  (Content)  │  │  (Media)    │  │  (Search)    │  │ (Events)  │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
└────────────────────────────────────┼──────────────────────────────────────┘
                                     │
┌────────────────────────────────────┼──────────────────────────────────────┐
│                      INFRASTRUCTURE LAYER                                │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │         PROXMOX CLUSTER          │                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │   Lab VMs   │  │   SIEM      │  │   Attack    │  │  Sandbox   │ │  │
│  │  │  (Kali/Win) │  │  (Wazuh)    │  │   Targets   │  │  Network   │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
│  ┌─────────────────────────────────┼───────────────────────────────────┐  │
│  │         MONITORING               │                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │  │
│  │  │ Prometheus  │  │   Grafana   │  │    Loki     │  │   Alert    │ │  │
│  │  │  (Metrics)  │  │ (Dashboard) │  │   (Logs)    │  │  Manager   │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘ │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                    │                                      │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Service Specifications

### Auth Service
- **Technology:** Node.js + Passport.js
- **Protocols:** OAuth 2.0, SAML 2.0, OpenID Connect
- **Features:**
  - JWT token management (access + refresh)
  - SSO integration (Azure AD, Google Workspace, Okta)
  - Multi-factor authentication
  - Role-based access control (RBAC)
  - Session management
- **Endpoints:**
  - `POST /auth/login`
  - `POST /auth/register`
  - `POST /auth/refresh`
  - `POST /auth/logout`
  - `GET /auth/sso/:provider`

### User Service
- **Technology:** Node.js + Prisma ORM
- **Features:**
  - Tenant isolation (multi-tenant)
  - User profile management
  - Role assignment (auto + manual)
  - Team/department management
  - Learning profile tracking
- **Endpoints:**
  - `GET /users`
  - `GET /users/:id`
  - `PUT /users/:id`
  - `POST /users/bulk-import`
  - `GET /users/:id/learning-profile`

### Learning Engine (LMS Core)
- **Technology:** Node.js + MongoDB (content) + PostgreSQL (progress)
- **Features:**
  - Content delivery (video, HTML, interactive)
  - Progress tracking (per user, per module, per item)
  - Learning path management
  - Enrollment automation
  - Scheduling & reminders
- **Endpoints:**
  - `GET /modules`
  - `GET /modules/:id`
  - `POST /modules/:id/start`
  - `POST /modules/:id/progress`
  - `GET /learning-paths`
  - `POST /learning-paths/:id/enroll`

### Assessment Service
- **Technology:** Node.js + Redis (session scoring)
- **Features:**
  - Quiz engine (multiple choice, true/false, matching)
  - Practical lab scoring (cyber range)
  - CTF challenge validation
  - Anti-cheating measures
  - Instant feedback
- **Endpoints:**
  - `GET /assessments/:id`
  - `POST /assessments/:id/submit`
  - `GET /assessments/:id/results`
  - `POST /labs/:id/start`
  - `POST /labs/:id/submit`

### Certificate Engine
- **Technology:** Node.js + Puppeteer (PDF generation)
- **Features:**
  - PDF certificate generation
  - Digital signatures
  - QR code verification
  - LinkedIn integration
  - Batch generation
- **Endpoints:**
  - `GET /certificates/:id`
  - `POST /certificates/generate`
  - `GET /certificates/verify/:code`

### Compliance Reporting Service
- **Technology:** Node.js + PostgreSQL
- **Features:**
  - POPIA section mapping
  - Audit-ready report generation
  - Gap analysis
  - Remediation planning
  - Historical tracking
- **Endpoints:**
  - `GET /compliance/dashboard`
  - `GET /compliance/reports`
  - `POST /compliance/reports/generate`
  - `GET /compliance/gap-analysis`

### Content Delivery Service
- **Technology:** Node.js + CDN (Cloudflare/KeyCDN)
- **Features:**
  - Video streaming (HLS/DASH)
  - HTML content serving
  - Asset management
  - Version control
  - A/B testing
- **Endpoints:**
  - `GET /content/:moduleId`
  - `GET /content/:moduleId/video`
  - `GET /content/:moduleId/assets`

### Cyber Range Services

#### Lab Orchestration Service
- **Technology:** Python + Proxmox API
- **Features:**
  - VM provisioning (Kali, Windows, Ubuntu)
  - Docker container orchestration
  - Network isolation (VLANs)
  - Lab lifecycle management (spawn, monitor, teardown)
  - Resource allocation
- **Endpoints:**
  - `POST /labs/spawn`
  - `GET /labs/:id/status`
  - `POST /labs/:id/terminate`
  - `GET /labs/:id/access`

#### Scenario Engine
- **Technology:** Python + YAML configs
- **Features:**
  - Pre-built attack chains
  - Scenario configuration
  - Hint system
  - Progress tracking
  - Difficulty levels
- **Endpoints:**
  - `GET /scenarios`
  - `GET /scenarios/:id`
  - `POST /scenarios/:id/start`

#### Scoring Engine
- **Technology:** Python + Redis
- **Features:**
  - Automated flag checking
  - Time-based scoring
  - Hint penalty system
  - Leaderboard management
  - Anti-cheat detection
- **Endpoints:**
  - `POST /flags/submit`
  - `GET /scores/:userId`
  - `GET /leaderboards/:scenarioId`

---

## Data Model

### Core Entities

```
Tenant
├── id: UUID (PK)
├── name: String
├── domain: String
├── subscription_tier: Enum [essential, professional, enterprise]
├── subscription_status: Enum [active, suspended, cancelled]
├── created_at: Timestamp
├── updated_at: Timestamp
└── Users (1:N)
    ├── id: UUID (PK)
    ├── tenant_id: UUID (FK)
    ├── email: String (unique per tenant)
    ├── first_name: String
    ├── last_name: String
    ├── role: Enum [admin, manager, learner, io]
    ├── department: String
    ├── learning_profile: JSON
    ├── created_at: Timestamp
    └── Enrollments (1:N)
        ├── id: UUID (PK)
        ├── user_id: UUID (FK)
        ├── learning_path_id: UUID (FK)
        ├── status: Enum [active, completed, expired]
        ├── enrolled_at: Timestamp
        ├── completed_at: Timestamp
        └── Completions (1:N)
            ├── id: UUID (PK)
            ├── enrollment_id: UUID (FK)
            ├── module_id: UUID (FK)
            ├── status: Enum [in_progress, completed, failed]
            ├── score: Integer
            ├── time_spent: Integer (seconds)
            ├── completed_at: Timestamp
            └── Certificate (1:1)
                ├── id: UUID (PK)
                ├── completion_id: UUID (FK)
                ├── certificate_number: String (unique)
                ├── pdf_url: String
                ├── qr_code: String
                ├── issued_at: Timestamp
                └── verified_at: Timestamp

Learning_Path
├── id: UUID (PK)
├── tenant_id: UUID (FK, nullable)
├── name: String
├── description: Text
├── type: Enum [foundation, role_specific, advanced]
├── target_roles: Array[String]
├── popia_sections: Array[String]
├── created_at: Timestamp
└── Modules (1:N, ordered)
    ├── id: UUID (PK)
    ├── path_id: UUID (FK)
    ├── title: String
    ├── description: Text
    ├── type: Enum [video, interactive, lab, quiz]
    ├── duration: Integer (minutes)
    ├── popia_sections: Array[String]
    ├── content_url: String
    ├── order_index: Integer
    └── Assessments (1:N)
        ├── id: UUID (PK)
        ├── module_id: UUID (FK)
        ├── type: Enum [quiz, practical, ctf]
        ├── questions: JSON
        ├── passing_score: Integer
        └── Attempts (1:N)
            ├── id: UUID (PK)
            ├── assessment_id: UUID (FK)
            ├── user_id: UUID (FK)
            ├── answers: JSON
            ├── score: Integer
            ├── passed: Boolean
            ├── started_at: Timestamp
            └── submitted_at: Timestamp

Phishing_Campaign
├── id: UUID (PK)
├── tenant_id: UUID (FK)
├── name: String
├── template_id: UUID (FK)
├── target_users: Array[UUID]
├── scheduled_at: Timestamp
├── sent_at: Timestamp
├── status: Enum [draft, scheduled, sending, completed]
└── Results (1:N)
    ├── id: UUID (PK)
    ├── campaign_id: UUID (FK)
    ├── user_id: UUID (FK)
    ├── email_opened: Boolean
    ├── link_clicked: Boolean
    ├── credentials_entered: Boolean
    ├── reported: Boolean
    └── created_at: Timestamp

Cyber_Range_Session
├── id: UUID (PK)
├── user_id: UUID (FK)
├── scenario_id: UUID (FK)
├── lab_vm_id: String
├── status: Enum [spawning, active, completed, terminated]
├── started_at: Timestamp
├── completed_at: Timestamp
├── score: Integer
├── flags_captured: Integer
└── Flags (1:N)
    ├── id: UUID (PK)
    ├── session_id: UUID (FK)
    ├── flag_code: String
    ├── submitted_at: Timestamp
    └── correct: Boolean
```

---

## API Design Principles

### RESTful + JSON
- Standard HTTP methods (GET, POST, PUT, DELETE)
- JSON request/response bodies
- Consistent error format
- Pagination (cursor-based for large lists)

### Authentication
- Bearer token (JWT) in Authorization header
- Token refresh mechanism
- SSO flow for enterprise clients

### Rate Limiting
- Tier-based limits:
  - Essential: 100 req/min
  - Professional: 500 req/min
  - Enterprise: 2000 req/min

### Versioning
- URL path versioning: `/api/v1/...`
- Deprecation headers for sunset features

### Error Handling
```json
{
  "error": {
    "code": "MODULE_NOT_FOUND",
    "message": "The requested module does not exist",
    "details": {
      "moduleId": "abc-123"
    },
    "requestId": "req-xyz-789"
  }
}
```

---

## Security Architecture

### Data Protection
- **Encryption at rest:** AES-256 (PostgreSQL, MongoDB, S3)
- **Encryption in transit:** TLS 1.3 (all endpoints)
- **Key management:** HashiCorp Vault
- **Secrets:** Environment variables + Vault, never in code

### Access Control
- **RBAC:** Role-based access control per tenant
- **ABAC:** Attribute-based for fine-grained (e.g., department-level content)
- **API keys:** For service-to-service communication
- **IP whitelisting:** Enterprise feature

### Audit Logging
- All admin actions logged
- Immutable log storage (WORM)
- 7-year retention (POPIA requirement)
- SIEM integration (Wazuh)

### Vulnerability Management
- Dependency scanning (Snyk/Dependabot)
- Container scanning (Trivy)
- Penetration testing (quarterly)
- Bug bounty program (planned)

---

## Scalability Plan

### Phase 1: MVP (0-100 clients)
- Single server deployment
- Docker Compose orchestration
- PostgreSQL + Redis on same host
- Proxmox for cyber range (existing infrastructure)

### Phase 2: Growth (100-500 clients)
- Kubernetes cluster (3 nodes)
- Managed PostgreSQL (RDS/Cloud SQL)
- Redis Cluster
- CDN for content delivery
- Horizontal pod autoscaling

### Phase 3: Scale (500+ clients)
- Multi-region deployment (JHB + CT)
- Database sharding by tenant
- Read replicas for reporting
- Dedicated cyber range clusters
- Global CDN

---

## Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend** | Next.js 14, React, Tailwind CSS | SSR, performance, SA market familiarity |
| **Mobile** | React Native | Cross-platform, shared codebase |
| **API** | Node.js, Express, Fastify | Performance, ecosystem, team expertise |
| **Database** | PostgreSQL 15 | ACID, JSON support, reliability |
| **Cache** | Redis 7 | Sessions, leaderboards, real-time |
| **Search** | Elasticsearch | Full-text search, analytics |
| **Queue** | Kafka / RabbitMQ | Event streaming, decoupling |
| **Storage** | MinIO / S3 | Object storage, CDN-compatible |
| **Containers** | Docker, Kubernetes | Portability, orchestration |
| **Cyber Range** | Proxmox, Docker, KVM | Existing infrastructure, flexibility |
| **Monitoring** | Prometheus, Grafana, Loki | Metrics, dashboards, logs |
| **CI/CD** | GitHub Actions | Existing workflow, integration |

---

## Deployment Architecture

### Production Environment
```
┌─────────────────────────────────────────┐
│           LOAD BALANCER                  │
│         (Cloudflare / Nginx)             │
└─────────────────────────────────────────┘
                   │
    ┌──────────────┼──────────────┐
    ▼              ▼              ▼
┌────────┐   ┌────────┐   ┌────────┐
│  API   │   │  API   │   │  API   │
│ Node 1 │   │ Node 2 │   │ Node 3 │
└────────┘   └────────┘   └────────┘
    │              │              │
    └──────────────┼──────────────┘
                   │
    ┌──────────────┼──────────────┐
    ▼              ▼              ▼
┌────────┐   ┌────────┐   ┌────────┐
│  DB    │   │  Cache │   │ Search │
│Primary │   │ Redis  │   │   ES   │
└────────┘   └────────┘   └────────┘
```

### Cyber Range Environment
```
┌─────────────────────────────────────────┐
│         PROXMOX CLUSTER                  │
│  ┌─────────────────────────────────┐   │
│  │      Management Node             │   │
│  │  • API Gateway • Orchestrator    │   │
│  └─────────────────────────────────┘   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │  Lab    │ │  Lab    │ │  Lab    │  │
│  │ Node 1  │ │ Node 2  │ │ Node 3  │  │
│  │ 8 vCPUs │ │ 8 vCPUs │ │ 8 vCPUs │  │
│  │ 32GB RAM│ │ 32GB RAM│ │ 32GB RAM│  │
│  │ 500GB   │ │ 500GB   │ │ 500GB   │  │
│  └─────────┘ └─────────┘ └─────────┘  │
└─────────────────────────────────────────┘
```

---

## Development Standards

### Code Quality
- ESLint + Prettier (enforced)
- TypeScript (strict mode)
- Unit test coverage > 80%
- Integration tests for all APIs
- E2E tests for critical flows

### Git Workflow
- Main branch: production
- Develop branch: integration
- Feature branches: `feature/description`
- Pull requests required
- Code review mandatory
- CI passes before merge

### Documentation
- API docs: OpenAPI 3.0 (Swagger)
- Code docs: JSDoc/TSDoc
- Architecture docs: This document + ADRs
- Runbooks: Incident response, deployment

---

*Technical Architecture v1.0 | July 2026*
*Siviko Technologies Group — We protect what matters.*
