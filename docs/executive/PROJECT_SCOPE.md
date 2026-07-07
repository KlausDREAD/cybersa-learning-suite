# CyberSA Enterprise Learning Suite — Project Scope Document
## POPIA-Aligned | SA-Contextualized | Cyber Range-Integrated
### Siviko Technologies Group — Confidential Draft v1.0

---

## 1. EXECUTIVE VISION

Build South Africa's definitive cybersecurity workforce development platform — a cyber range-integrated learning suite that transforms SME employees from liabilities into defenders. Every module maps to POPIA obligations, every scenario reflects real SA attacks, and every completion generates compliance evidence the Information Regulator accepts.

**Core Value Proposition:**
> "The only SA-native platform where your staff learn by defending against actual South African attack patterns — and every hour of training becomes a POPIA compliance record."

---

## 2. STRATEGIC POSITIONING

| Attribute | Our Position |
|---|---|
| **Target** | SA SMEs (10-200 staff) — any client whose budget matches our tiers |
| **Differentiator** | SA-native threat scenarios + POPIA compliance evidence + cyber range hands-on labs |
| **Delivery Model** | Platform + Services Hybrid (self-serve learning + tailored client services) |
| **Integration** | Module within CyberSA Platform, leveraging existing auth, reporting, and agent infrastructure |
| **Competitive Moat** | Local threat intelligence + regulatory alignment + practical cyber range — impossible for KnowBe4 to replicate |

---

## 3. PLATFORM ARCHITECTURE

### 3.1 High-Level Component Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CYBERSA PLATFORM (Existing)                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   POPIA     │  │   Agent     │  │  Dashboard  │  │   LEARNING SUITE    │ │
│  │  Compliance │  │   Control   │  │   & Reports │  │   (This Project)    │ │
│  │   Module    │  │   Center    │  │             │  │                     │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────────────┘ │
│                                                      │                      │
│                              ┌───────────────────────┼───────────────────┐  │
│                              ▼                       ▼                   ▼  │
│                    ┌─────────────────┐    ┌─────────────────┐   ┌────────┐ │
│                    │ Learning Mgmt   │    │  Cyber Range    │   │Service │ │
│                    │   Engine (LMS)  │    │   Environment   │   │ Layer  │ │
│                    └─────────────────┘    └─────────────────┘   └────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Module Breakdown

#### A. Learning Management Engine (LMS Core)
- **Content delivery** — Video, interactive, text, quiz-based modules
- **Progress tracking** — Per-employee, per-team, per-module analytics
- **Certification engine** — Completion certificates with POPIA section mapping
- **Compliance reporting** — Exportable reports for Information Regulator audits
- **Role-based learning paths** — Auto-assigned based on employee role
- **Scheduling & reminders** — Automated nudges, deadline management
- **Assessment engine** — Quizzes, practical labs, phishing simulations

#### B. Cyber Range Environment
- **Isolated lab environments** — Docker/KVM-based sandboxed networks per student
- **Scenario replay engine** — Pre-built attack chains from real SA incidents
- **Honeypot integration** — Live deception environments for advanced learners
- **Capture-the-flag modules** — Gamified skill validation
- **Team exercises** — Multi-student tabletop simulations
- **Forensic workstations** — Pre-configured analysis tools (SIEM, packet capture)

#### C. Services Layer (Hybrid Component)
- **Onboarding workshops** — Live POPIA + security awareness sessions (virtual/on-site)
- **Custom phishing campaigns** — Tailored simulation design per client industry
- **Tabletop exercises** — Facilitated breach response drills with client leadership
- **Executive briefings** — Board-level cyber risk presentations
- **Quarterly threat briefings** — SA-specific threat landscape updates
- **Custom content development** — Client-specific training modules
- **Information Officer coaching** — POPIA accountability support

---

## 4. CONTENT ARCHITECTURE

### 4.1 Learning Path Structure

```
Every employee gets auto-enrolled into:
├── Foundation Track (Mandatory — All Staff)
│   ├── SA Cyber Threat Landscape Overview
│   ├── POPIA Basics for Every Employee
│   ├── Password Security & MFA
│   ├── Phishing Recognition (SA Examples)
│   ├── Social Engineering Defense
│   ├── Device & Remote Work Security
│   ├── Safe Email & Communication Practices
│   ├── Incident Reporting — "I Think I Clicked Something"
│   └── Personal Cyber Hygiene (Bonus Track)
│
├── Role-Specific Tracks (Auto-Assigned)
│   ├── Reception & Front Office
│   ├── Finance & Payments
│   ├── HR & Recruitment
│   ├── IT & Technical Staff
│   ├── Management & Leadership
│   └── Information Officer Track
│
└── Advanced Tracks (Elective + Cyber Range)
    ├── Incident Response Fundamentals
    ├── Malware Analysis Basics
    ├── Network Security Essentials
    ├── Secure Development Practices
    ├── Threat Hunting Introduction
    └── SOC Analyst Fundamentals
```

### 4.2 SA-Specific Threat Module Catalog

| Module Code | Title | SA Context | Target Tier | POPIA Section |
|---|---|---|---|---|
| SA-PHISH-01 | SARS & Tax Season Phishing | Fake eFiling, refund scams, deadline pressure | Foundation | Sec 19, 22 |
| SA-PHISH-02 | Banking App Spoofing | ABSA, FNB, Standard Bank, Capitec fake apps | Foundation | Sec 19, 22 |
| SA-PHISH-03 | Eskom & Load-Shedding Scams | Fake outage notifications, payment demands | Foundation | Sec 19 |
| SA-PHISH-04 | BEE & Supplier Verification Fraud | Fake BEE certificates, supplier impersonation | Foundation | Sec 21 |
| SA-BEC-01 | CEO Fraud & Wire Transfer Scams | Fake executive emails, urgent payment requests | Role-Specific (Finance) | Sec 19, 22 |
| SA-BEC-02 | Supplier Compromise & Invoice Fraud | Hijacked supplier emails, changed banking details | Role-Specific (Finance) | Sec 19, 22 |
| SA-RANSOM-01 | Ransomware Defense for SMEs | Double extortion, backup strategy, response | Role-Specific (IT/Mgmt) | Sec 22, 26 |
| SA-INSIDER-01 | Insider Threat Indicators | Disgruntled employees, data theft, negligence | Role-Specific (HR/Mgmt) | Sec 8, 19 |
| SA-MOBILE-01 | SIM-Swapping Prevention | SA's #1 personal banking attack vector | Foundation | Sec 19 |
| SA-CLOUD-01 | Safe Cloud & Data Storage | POPIA-compliant cloud use, transborder flows | Role-Specific (IT) | Sec 20 |
| SA-POPIA-01 | Information Officer Essentials | Duties, accountability, breach notification | Role-Specific (IO) | Sec 55, 56 |
| SA-POPIA-02 | Processing Agreements & Vendor Risk | Managing operators, contracts, compliance | Role-Specific (IO/Mgmt) | Sec 21 |
| SA-TABLETOP-01 | Breach Response Simulation | Walk-through realistic SA breach scenario | Advanced (Cyber Range) | Sec 22, 26 |
| SA-FORENSIC-01 | Evidence Preservation Basics | What to do (and not do) after suspected breach | Role-Specific (IT) | Sec 22 |

### 4.3 Personal Cyber Hygiene Bonus Track (Off-Work Protection)

| Module | Topic |
|---|---|
| HOME-01 | Home Wi-Fi Security & Router Hardening |
| HOME-02 | Banking App Safety & SIM-Swap Defense |
| HOME-03 | Social Media OSINT — What Attackers See |
| HOME-04 | Family Digital Safety & Child Protection |
| HOME-05 | Travel Security (Airports, Hotels, Public Wi-Fi) |
| HOME-06 | Smart Home & IoT Device Risks |
| HOME-07 | Online Shopping & Payment Safety |
| HOME-08 | Identity Theft Prevention in SA |

---

## 5. CYBER RANGE INTEGRATION

### 5.1 Cyber Range Functions

The cyber range serves three purposes:
1. **Learn** — Guided hands-on labs with step-by-step instruction
2. **Teach** — Instructors can demonstrate attacks live, students follow along
3. **Prove** — Practical assessments where students must detect/defend against attacks

### 5.2 Lab Environment Types

| Lab Type | Description | Example |
|---|---|---|
| **Walkthrough Labs** | Guided, step-by-step with hints | "Trace this phishing email's headers" |
| **Challenge Labs** | Goal-oriented, minimal guidance | "Find the malware on this network" |
| **CTF Scenarios** | Competitive, timed challenges | Capture flags by exploiting vulnerabilities |
| **Team Exercises** | Multi-role breach simulations | "Your company just got ransomwared — respond" |
| **Sandbox Playgrounds** | Open exploration environments | Free-form SIEM, packet analysis practice |

### 5.3 SA-Specific Range Scenarios

| Scenario ID | Title | Attack Chain |
|---|---|---|
| RANGE-SA-01 | The Fake SARS Audit | Spear-phishing → credential harvest → fake "audit portal" data exfil |
| RANGE-SA-02 | Load-Shedding Ransomware | Phishing during blackout → delayed detection → encryption + double extortion |
| RANGE-SA-03 | The Compromised Supplier | Supplier email takeover → fake invoice → finance processes payment |
| RANGE-SA-04 | Insider Data Heist | Disgruntled employee → bulk data export → dark web sale |
| RANGE-SA-05 | SIM-Swap to CEO Fraud | SIM swap exec's phone → 2FA bypass → BEC wire transfer |
| RANGE-SA-06 | POPIA Breach Response | Data breach discovery → 72-hour assessment → Regulator notification |

---

## 6. SERVICES LAYER (HYBRID MODEL)

### 6.1 Service Tiers

| Service | Essential (Platform) | Professional (+Service) | Enterprise (Full Hybrid) |
|---|---|---|---|
| **Platform Access** | ✅ All modules | ✅ All modules + Range | ✅ Everything + Custom |
| **Phishing Simulations** | 1/quarter (template) | 2/quarter (customized) | Monthly (fully tailored) |
| **Live Workshops** | ❌ | 1 onboarding session | Quarterly + on-demand |
| **Tabletop Exercises** | ❌ | 1/year | 2/year + custom scenarios |
| **Threat Briefings** | Monthly newsletter | Quarterly live briefing | Monthly live + custom intel |
| **Custom Content** | ❌ | ❌ | ✅ Industry-specific modules |
| **Information Officer Support** | FAQ + docs | Email support | Dedicated IO advisor |
| **Compliance Reports** | Standard export | Assisted audit prep | White-glove Regulator prep |
| **Cyber Range Access** | Limited labs | Full lab library | Custom scenario dev |
| **Price (per emp/month)** | R 49 | R 99 | R 199 |

### 6.2 Tailored Service Capabilities

Per-client customization options:
- **Industry-specific phishing templates** (legal, healthcare, retail, manufacturing)
- **Custom tabletop scenarios** using client's actual vendor list, systems, org chart
- **Branded training portal** with client logo, policies, contact info
- **Integration with client HR/IT systems** (Azure AD, Google Workspace, SAP)
- **On-site delivery** for Johannesburg, Cape Town, Durban metros
- **Multilingual content** (English, Afrikaans, Zulu, Xhosa — phased)

---

## 7. POPIA COMPLIANCE MAPPING

### 7.1 Regulatory Coverage

| POPIA Section | Requirement | Learning Suite Coverage |
|---|---|---|
| **Section 8** | Information Officer duties | Dedicated IO track, accountability modules |
| **Section 19** | Appropriate safeguards | All foundation modules, technical security training |
| **Section 20** | Transborder data flows | Cloud security module, data localization training |
| **Section 21** | Processor agreements | Vendor risk module, contract essentials |
| **Section 22** | Security measures | Ransomware, incident response, encryption modules |
| **Section 26** | Breach notification | Breach discovery, 72-hour assessment, notification process |
| **Section 55** | IO appointment & registration | Registration walkthrough, role clarity |
| **Section 56** | Deputy IOs | Deputy training, escalation procedures |

### 7.2 Compliance Evidence Output

The platform generates:
- **Training completion certificates** (per employee, per module)
- **Aggregate compliance dashboards** (% staff trained, % compliant)
- **Audit-ready exports** (CSV/PDF for Information Regulator submissions)
- **Gap analysis reports** (who hasn't completed mandatory training)
- **Remediation plans** (auto-generated catch-up schedules)

---

## 8. TECHNICAL ARCHITECTURE

### 8.1 Integration with CyberSA Platform

```
CyberSA Platform (Existing Infrastructure)
│
├── Auth Service (JWT, SSO-ready)
├── User Management (tenants, roles, RBAC)
├── Agent Control Center (AGENT-001/002/003)
├── Notification Service (email, SMS, in-app)
├── Reporting Engine (charts, exports, scheduling)
│
└── NEW: Learning Suite Module
    ├── Content Delivery API (video streaming, module serving)
    ├── Assessment API (quizzes, labs, scoring)
    ├── Progress Tracking API (completion, time-on-task)
    ├── Certification API (PDF generation, verification)
    ├── Cyber Range Orchestration API (lab spawn, teardown, monitoring)
    ├── Compliance Reporting API (audit exports, POPIA mapping)
    └── Services Booking API (workshop scheduling, consultant allocation)
```

### 8.2 Cyber Range Technical Stack

| Component | Technology |
|---|---|
| **Virtualization** | Proxmox VE (existing infrastructure) |
| **Container Labs** | Docker + Docker Compose per student |
| **VM Labs** | KVM/QEMU via Proxmox |
| **Network Isolation** | VLANs per student lab (existing VLAN design) |
| **Lab Orchestration** | Custom API + Proxmox API |
| **Web Terminal** | Apache Guacamole or ttyd (browser-based SSH/RDP) |
| **SIEM for Labs** | Wazuh (existing deployment) or ELK stack |
| **Attack Simulation** | Caldera, Atomic Red Team, custom scripts |
| **Lab Monitoring** | Prometheus + Grafana per range instance |

### 8.3 Data Model (High-Level)

```
Tenant (existing)
└── Learning_Program
    ├── Learning_Path (Foundation, Role-Specific, Advanced)
    │   └── Module (video, interactive, lab, quiz)
    │       ├── Content_Item (video file, HTML page, lab descriptor)
    │       ├── Assessment (quiz, practical, CTF)
    │       └── Completion_Record (per user)
    ├── Enrollment (user → path assignment)
    ├── Phishing_Campaign (scheduled simulations)
    ├── Tabletop_Exercise (scheduled events)
    └── Compliance_Report (generated exports)

User (existing)
└── Learning_Profile
    ├── Enrollments
    ├── Completions
    ├── Certificates
    ├── Cyber_Range_Sessions
    └── Phishing_Simulation_Results
```

---

## 9. IMPLEMENTATION ROADMAP

### Phase 0: Foundation (Weeks 1-2)
- Finalize content architecture and module catalog
- Set up cyber range infrastructure on Proxmox
- Build base lab images (Kali, Windows 10, Ubuntu, SIEM)
- Develop content authoring templates and style guide

### Phase 1: MVP Core (Weeks 3-8) — "Prove the Hill"
**Goal:** Launch Foundation Track + basic cyber range + 1 SA scenario

| Week | Deliverable |
|---|---|
| 3 | LMS API endpoints (modules, progress, assessments) |
| 4 | Foundation Track content (8 modules, text + video scripts) |
| 5 | Quiz engine + certification PDF generation |
| 6 | Cyber range lab orchestration (spawn/teardown/scoring) |
| 7 | RANGE-SA-01 (Fake SARS Audit) scenario build |
| 8 | Integration with CyberSA auth, dashboard, reporting |

**MVP Success Criteria:**
- [ ] Foundation Track completable end-to-end
- [ ] 1 cyber range scenario runs successfully
- [ ] Completion certificate generates with POPIA section mapping
- [ ] Compliance report exports to PDF
- [ ] Phishing simulation sends 1 template campaign

### Phase 2: Role-Specific Expansion (Weeks 9-14)
- Build 5 role-specific tracks (Reception, Finance, HR, IT, Management)
- Add 4 more SA-specific threat modules
- Build 2 more cyber range scenarios
- Launch Professional tier (services hybrid)
- Custom phishing campaign builder

### Phase 3: Advanced + Full Services (Weeks 15-22)
- Advanced tracks with full cyber range integration
- Information Officer dedicated track
- Team tabletop exercise platform
- Enterprise tier with custom content capability
- Services booking and consultant management
- Full POPIA compliance evidence automation

### Phase 4: Scale & Optimize (Weeks 23-30)
- Multilingual content (Afrikaans, Zulu)
- Mobile app for learning on-the-go
- AI-powered personalized learning recommendations
- Client analytics and benchmarking
- Channel partner program (resellers)

---

## 10. SUCCESS METRICS

### Platform Metrics
| Metric | Target (6 months) | Target (12 months) |
|---|---|---|
| Active SME clients | 25 | 100 |
| Total learners on platform | 500 | 3,000 |
| Avg. course completion rate | >70% | >80% |
| Phishing simulation click rate (improvement) | 40% → 15% | 40% → 8% |
| Cyber range lab completions | 200 | 1,500 |

### Business Metrics
| Metric | Target (6 months) | Target (12 months) |
|---|---|---|
| MRR (Monthly Recurring Revenue) | R 49,000 | R 297,000 |
| Services revenue (% of total) | 30% | 25% |
| Client retention rate | >85% | >90% |
| Net Promoter Score | >40 | >50 |

### Compliance Metrics
| Metric | Target |
|---|---|
| Clients with 100% foundation completion | >80% |
| Information Officer training compliance | >90% |
| Audit-ready report generation | <5 minutes |
| POPIA section coverage | 100% of applicable sections |

---

## 11. RISK REGISTER

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Content creation slower than expected | High | High | Start with text+quiz modules, video in Phase 2; hire content developer |
| Cyber range infrastructure costs escalate | Medium | Medium | Start with Docker containers, VMs only for advanced; Proxmox already deployed |
| KnowBe4 drops SA pricing to compete | Low | High | Double down on SA context + POPIA + services — they can't match local |
| POPIA enforcement slows | Medium | Medium | Pivot messaging to "prevent ransomware/business loss" — business case still strong |
| SME clients resistant to per-seat pricing | Medium | Medium | Offer tiered bundles (25-pack, 50-pack, unlimited) + annual discount |
| Cyber range complexity delays launch | High | High | Defer full range to Phase 2; MVP uses simulated labs in browser |

---

## 12. TEAM REQUIREMENTS

| Role | Phase 1 | Phase 2 | Source |
|---|---|---|---|
| **Learning Content Developer** | 1 (contractor) | 1 (full-time) | Hire — instructional design + cybersecurity background |
| **Cyber Range Engineer** | 1 (existing team) | 1 (dedicated) | Thato/Proxmox team initially |
| **Services Consultant** | 0 | 1 (part-time) | Dreadknaught initially, then hire |
| **Frontend Developer** | 1 (AGENT-003) | 1 | Existing |
| **Backend Developer** | 1 (existing) | 1 | Existing |
| **Video Producer** | 0 | 1 (contract) | Contract per module batch |

---

## 13. BUDGET ESTIMATE (MVP Phase 1)

| Line Item | Estimate |
|---|---|
| Content development (contractor, 6 weeks) | R 45,000 |
| Cyber range infrastructure (VMs, storage, networking) | R 15,000 |
| Video production (8 modules, contractor) | R 24,000 |
| Platform development (existing team, allocated) | R 60,000 |
| Phishing simulation infrastructure (domain, email) | R 3,000 |
| Compliance/legal review (POPIA mapping accuracy) | R 10,000 |
| **MVP Total** | **R 157,000** |
| Monthly run-rate (infra, contractor, tools) | R 12,000 |

---

## 14. DECISION LOG

| Date | Decision | Rationale |
|---|---|---|
| 2026-07-07 | POPIA-compliance-first positioning | Regulatory tailwind creates budget urgency; enforcement active |
| 2026-07-07 | SME-only initial focus | 98% of SA businesses, massive underserved market |
| 2026-07-07 | Platform + services hybrid | Deeper relationships, higher ACV, tailored value |
| 2026-07-07 | Cyber range integration | Differentiation impossible for global competitors to replicate |
| 2026-07-07 | Modular integration with CyberSA | Leverages existing infrastructure, single platform stickiness |
| 2026-07-07 | Foundation Track MVP first | Common denominator — all employees need it, fastest time-to-value |

---

*Document Owner: Dreadknaught | Siviko Technologies Group*
*Next Review: Post-MVP launch (Week 8)*
*Status: SCOPE FINALIZED — Ready for Sprint 1 Planning*
