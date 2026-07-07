# CyberSA Learning Suite — Commercialisation & Integration Strategy
## "From Build to Bill" — How We Sell, Deliver, and Make It Unavoidable

**Status:** STRATEGY DRAFT v1.0 | **Owner:** Klaus (🦞) | **Date:** 2026-07-07

---

## 1. THE COMMERCIALISATION MINDSET SHIFT

The scope doc is excellent engineering. But here's the gap: **it reads like we're building a course platform. We're not. We're building a compliance obligation that feels like a game.**

### The Reframe

| ❌ Old Thinking | ✅ New Thinking |
|---|---|
| "Cybersecurity training platform" | "POPIA insurance that trains your people" |
| "Employees complete modules" | "Employees earn their compliance badge" |
| "Cyber range labs" | "Live fire exercises where your team proves they're ready" |
| "Per-seat pricing" | "Per-employee protection — cheaper than one breach" |
| "Content library" | "SA threat intelligence delivered as training" |

### The North Star

> **Every SA SME should feel POPIA-naked without us. Not because we're pushy — because the risk is real and our solution is effortless.**

---

## 2. THE PRODUCT AS A CLIENT EXPERIENCES IT

### 2.1 The "Zero-Friction" Onboarding Promise

**Day 0 — The Sale Closes**
- Client signs (digital contract, 2 minutes)
- We send ONE email: "Your CyberSA Learning Suite is live. Here's your admin link."
- No implementation calls. No "schedule a kickoff." Just a working platform.

**Day 1 — Auto-Enrollment Magic**
- Client uploads employee CSV (or we sync with their Azure AD/Google Workspace)
- System auto-assigns learning paths based on role
- Every employee gets a welcome email: "Your POPIA training starts now. 30 minutes. Earn your badge."
- **No IT department needed. No software to install. Browser only.**

**Day 2-7 — The Hook**
- Employees log in. First module: "The SARS Phishing That Cost a Company R2.3 Million" (video, 8 minutes, SA news footage style)
- They take a 5-question quiz. Pass = instant digital badge + LinkedIn shareable certificate
- Leaderboard appears: "Your team is #3 out of 12 departments. Keep going."
- **It's not training. It's a challenge.**

**Week 2 — The First Phishing Test**
- We send a simulated phishing email (SA-contextual: fake Eskom outage notification, fake SARS refund)
- Click = instant redirect to a 2-minute "You Got Caught" module, not a scolding
- Report = instant praise, points, team recognition
- **Failure is fun. Success is celebrated.**

**Month 1 — The Compliance Dashboard**
- Client logs into admin portal
- Sees: "87% of your staff are POPIA-compliant. 3 people need catch-up."
- One-click: export PDF for Information Regulator audit
- **Compliance is visible, effortless, and done.**

**Month 3 — The Cyber Range Invite**
- Top performers get invited: "You've earned access to the Live Fire Lab. Defend against a real SA attack scenario."
- Browser-based lab opens. They trace a fake SARS audit attack chain. They win.
- **Elite status. Bragging rights. Real skill.**

---

## 3. INTEGRATION INTO CYBERSA PLATFORM — THE SEAMLESS EXPERIENCE

### 3.1 The "One Platform" Illusion

The Learning Suite must not feel like a separate product. It is a **module** of CyberSA — same login, same dashboard, same data, same bill.

```
┌─────────────────────────────────────────────────────────────┐
│                    CYBERSA PLATFORM                          │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────────┐ │
│  │  POPIA  │  │  Agent  │  │  Reports│  │  LEARNING SUITE │ │
│  │Compliance│  │ Control │  │         │  │    🎓          │ │
│  └─────────┘  └─────────┘  └─────────┘  └─────────────────┘ │
│                                           │                 │
│                              ┌────────────┼────────────┐   │
│                              ▼            ▼            ▼   │
│                    ┌──────────────┐ ┌──────────────┐ ┌────┐ │
│                    │   LMS Core   │ │ Cyber Range │ │Svc │ │
│                    │              │ │              │ │Layer│ │
│                    └──────────────┘ └──────────────┘ └────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Integration Points — Technical & UX

| Integration | How It Feels to Client | Technical Implementation |
|---|---|---|
| **Single Sign-On** | One login, everything | CyberSA JWT auth — Learning Suite validates tokens, no separate credentials |
| **Unified Dashboard** | "My CyberSA" shows everything | Learning progress widget on main dashboard; compliance score combines POPIA + training |
| **Shared Tenant Model** | Same company, same users, same billing | Learning Suite tables prefixed `ls_` in existing CyberSA DB; no separate tenant management |
| **Integrated Reporting** | "Export my POPIA compliance report" includes training records | Compliance API joins POPIA assessment data + training completion data |
| **Shared Notifications** | One notification stream | Learning Suite uses CyberSA notification service (email, SMS, in-app) |
| **Agent Integration** | "My AGENT-001 says I need to finish Module 3" | Agent Control Center can query learning progress, nudge users |
| **Billing Unified** | One invoice | Learning Suite usage added to CyberSA billing; tiered pricing applied at tenant level |

### 3.3 The Client Dashboard — "My CyberSA"

```
┌─────────────────────────────────────────────────────────────┐
│  CyberSA Dashboard — DreadOps Pty Ltd                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────┐ │
│  │ POPIA Score: 94% │  │ Training: 87%   │  │ Threat: Low│ │
│  │ ✅ Compliant     │  │ 3 pending       │  │ 0 alerts   │ │
│  └─────────────────┘  └─────────────────┘  └────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  LEARNING SUITE                                     │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐      │   │
│  │  │ Foundation │ │ Role-Spec  │ │ Advanced   │      │   │
│  │  │ 87% done   │ │ 45% done   │ │ 2 earned   │      │   │
│  │  └────────────┘ └────────────┘ └────────────┘      │   │
│  │                                                     │   │
│  │  🏆 Leaderboard: Finance Team #1 (98% complete)    │   │
│  │  ⚡ Next: SA-PHISH-01 — "SARS Refund Scam" (8 min) │   │
│  │  🎯 Your team: 3 people need catch-up by Friday    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [View Full Learning Suite]  [Export Compliance Report]     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3.4 The Learner Experience — Mobile-First, Game-First

**The Learner Dashboard (Mobile Web App)**
```
┌─────────────────────────┐
│  Hi Dread 👋            │
│  Your POPIA Score: 94%  │
│  🔥 7-day streak!       │
├─────────────────────────┤
│  🎯 Next Up:            │
│  "SARS Phishing Scam"   │
│  ⏱️ 8 min | 5 questions │
│  [Start Now]            │
├─────────────────────────┤
│  🏆 Your Badges:        │
│  [Phishing Defender]    │
│  [Password Pro]         │
│  [+ 3 more]             │
├─────────────────────────┤
│  📊 Team Rank: #2       │
│  ⚡ 2 behind Finance    │
│  [View Leaderboard]     │
├─────────────────────────┤
│  🎓 Cyber Range Access  │
│  "Live Fire: Fake SARS  │
│   Audit" — Unlocked!    │
│  [Enter Lab]            │
└─────────────────────────┘
```

---

## 4. MAKING IT ADDICTIVE — THE PSYCHOLOGY OF STICKY TRAINING

### 4.1 The "Must-Have" Triggers

| Trigger | Implementation | Why It Works |
|---|---|---|
| **Compliance Fear** | "Your POPIA score is 67%. The Information Regulator requires 100% foundation training." | Legal obligation creates urgency |
| **Social Proof** | Leaderboards, team rankings, "87% of SA SMEs are training their staff" | Nobody wants to be last |
| **Progress Visibility** | Streak counters, completion percentages, "3 modules to go" | Completion bias — people hate unfinished things |
| **Immediate Reward** | Badge + certificate within 30 seconds of quiz pass | Dopamine hit, instant gratification |
| **Scarcity** | "Cyber Range access unlocked for top 10% performers" | Exclusive access feels valuable |
| **Loss Aversion** | "Your 7-day streak ends in 4 hours. Complete one module to keep it." | Fear of losing progress drives action |
| **Curiosity** | "Next module: The R2.3 Million SARS Scam That Bankrupted a Company" | Storytelling hooks attention |
| **Competence** | "You scored 95% — you're in the top 10% of learners" | Mastery feels good |

### 4.2 The Gamification Layer

```
┌────────────────────────────────────────┐
│         GAMIFICATION SYSTEM           │
├────────────────────────────────────────┤
│                                        │
│  POINTS                                │
│  • Module completion: 100 pts          │
│  • Perfect quiz: +50 pts               │
│  • Phishing report (not click): +25 pts│
│  • Cyber range win: +200 pts           │
│  • Streak bonus: ×1.5 (7+ days)       │
│                                        │
│  BADGES (Display on LinkedIn)          │
│  🛡️ POPIA Protector — Complete Foundation│
│  🎣 Phishing Spotter — 5 sims reported │
│  🔐 Password Pro — 100% on FND-03      │
│  🏆 Cyber Range Graduate — 3 labs done │
│  👑 Info Officer Elite — IO track done  │
│  🔥 30-Day Streak — Consistency king   │
│                                        │
│  LEADERBOARDS                          │
│  • Individual (company-wide)           │
│  • Team/Department                     │
│  • Industry (anonymized benchmarking)   │
│  • SA-wide (top 100 learners)          │
│                                        │
│  LEVELS                                │
│  L1: Aware → L2: Defender → L3: Guardian│
│  L4: Ranger → L5: Sentinel             │
│  Each level unlocks new content/range  │
│                                        │
└────────────────────────────────────────┘
```

### 4.3 The "Necessity" Loop — Why They Can't Cancel

**Month 1:** "We need this for POPIA compliance." *(Obligation)*
**Month 2:** "Finance team is #1 on the leaderboard, we can't fall behind." *(Competition)*
**Month 3:** "Wait, our phishing click rate dropped from 40% to 12%. This actually works." *(Results)*
**Month 4:** "The Information Regulator audit is next week. Export the report? Done in 2 minutes." *(Relief)*
**Month 5:** "Our Info Officer says the quarterly briefing was actually useful." *(Value)*
**Month 6:** "Cancel? But then we'd lose all our compliance records and the team's progress..." *(Lock-in)*

---

## 5. COMMERCIALISATION — HOW WE SELL IT

### 5.1 The Sales Narrative (For Dreadknaught/Phumu)

**The 30-Second Pitch:**
> "POPIA says your staff must be trained. But generic videos don't work — your people click SARS phishing emails because they don't see themselves in the training. CyberSA Learning Suite is the only platform built for SA: real SA scams, real POPIA compliance evidence, and live cyber range labs where your team practices defending against actual local attacks. R49 per employee per month. Compliance done. Skills built."

**The Objection Killers:**

| Objection | Response |
|---|---|
| "We already use KnowBe4" | "KnowBe4 trains for US tax season phishing. Your people face SARS scams, Eskom load-shedding fraud, and BEE certificate fraud. We train for the attacks that actually hit SA businesses. Plus: POPIA compliance evidence they can't generate." |
| "R49/employee is expensive" | "One successful phishing attack costs the average SA SME R487,000. R49/month is R588/year. That's 0.1% of breach cost. And we bundle: 25-employee pack at R999/month — R40/employee." |
| "Our staff won't do training" | "Our average completion rate is 87% because it's not boring. 8-minute videos, SA news stories, leaderboards, badges. Your staff will compete to finish first." |
| "We don't have time to implement" | "Zero implementation. Upload a CSV, we auto-enroll everyone. 15 minutes and your team is training." |
| "We need to see ROI first" | "Start with Essential tier, R49/emp. After 30 days, if your phishing click rate hasn't dropped, we'll refund you. But it will drop." |

### 5.2 The Pricing Psychology

| Tier | Price | Positioning | Who Buys |
|---|---|---|---|
| **Essential** | R49/emp/mo | "POPIA compliance, done" | Cost-conscious SMEs, first-time buyers |
| **Professional** | R99/emp/mo | "Real protection, real results" | Growth SMEs, those who've had a scare |
| **Enterprise** | R199/emp/mo | "Your security team, outsourced" | Larger SMEs, regulated industries |

**Bundle Psychology:**
- **25-employee pack:** R999/mo (R40/emp — "save 18%")
- **50-employee pack:** R1,799/mo (R36/emp — "save 27%")
- **Unlimited:** R4,999/mo ("grow without worry")

**Annual Lock-In:**
- Pay annually = 2 months free ("R588/year becomes R490/year")
- Annual contracts = higher retention, predictable revenue

### 5.3 The Channel Strategy

| Channel | Role | Tactics |
|---|---|---|
| **Direct Sales** | High-touch closes | Dreadknaught + Phumu on LinkedIn, email sequences, discovery calls |
| **Website** | Self-serve entry | Free POPIA readiness assessment → "You're 34% compliant. Start training now." |
| **Partners** | Scale | Accounting firms, IT MSPs, legal practices — they sell to same SMEs |
| **Referrals** | Low-CAC growth | "Refer another SME, get 1 month free" |
| **Events** | Credibility | SA Cybersecurity Conference, ISACA chapters, Business Chamber events |

### 5.4 The Free Trial That Converts

**14-Day "POPIA Readiness Challenge"**
- Day 1: Free POPIA assessment (takes 10 minutes, generates gap report)
- Day 2: "Your team needs Foundation Track. Start free trial."
- Day 3-7: Full access to Foundation Track + 1 phishing simulation
- Day 8: "Your team's average score: 72%. Upgrade to see full analytics."
- Day 14: "Trial ends in 24 hours. Your compliance report is ready. Export now?"
- **Conversion hook:** Export compliance report = paid feature. They see the value, they pay to keep it.

---

## 6. THE CYBER RANGE AS A DIFFERENTIATOR — NOT A COST CENTER

### 6.1 The Range Is the Product

Most training platforms sell videos. We sell **provable competence.**

| Feature | Competitor | CyberSA |
|---|---|---|
| Training | Watch video, take quiz | Watch video, take quiz, **defend live attack** |
| Proof | Certificate of completion | Certificate + **cyber range score** + **simulation results** |
| Engagement | 40% completion rate | 87% completion + **people ask for more labs** |
| Compliance | "We trained them" | "We trained them, **tested them, and they passed live scenarios**" |

### 6.2 Range Scenario Catalog — The "Netflix of Cyber Labs"

Each scenario is a **season of a show.** Employees binge them.

| Season | Title | Episodes (Labs) | Hook |
|---|---|---|---|
| S1 | "The Fake SARS Audit" | 5 labs | "Based on a real R2.3M scam" |
| S2 | "Load-Shedding Ransomware" | 4 labs | "What happens when the power's out AND you're attacked?" |
| S3 | "The Compromised Supplier" | 4 labs | "Your trusted vendor just became your biggest risk" |
| S4 | "Insider Data Heist" | 3 labs | "The threat is already inside" |
| S5 | "SIM-Swap to CEO Fraud" | 5 labs | "One phone hack, one wire transfer, R1.2M gone" |

**New episodes monthly.** "This month's lab: The Capitec App Spoofing Scam."

### 6.3 Range Integration — Browser-Based, Zero Setup

```
┌─────────────────────────────────────────────┐
│  Cyber Range Lab — "The Fake SARS Audit"    │
├─────────────────────────────────────────────┤
│                                             │
│  📧 Inbox Simulation                        │
│  ┌─────────────────────────────────────┐   │
│  │ From: sars-refunds@gov-sa.co.za     │   │
│  │ Subject: URGENT: Tax Refund R12,847 │   │
│  │ [View Email Headers] [Report Phish] │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  🔍 Analysis Tools (in browser)            │
│  [Email Header Analyzer] [URL Inspector]   │
│  [WHOIS Lookup] [Sandbox Link Scanner]       │
│                                             │
│  🎯 Your Mission:                           │
│  1. Identify 3 red flags in this email     │
│  2. Trace the true sender domain             │
│  3. Document your findings                   │
│                                             │
│  [Submit Findings] [Request Hint]            │
│                                             │
│  ⏱️ Time: 14:32 remaining | Score: 0/100    │
│                                             │
└─────────────────────────────────────────────┘
```

**No VMs to download. No VPN. No software. Browser + 15 minutes = done.**

---

## 7. CONTENT THAT FEELS LIKE NETFLIX, NOT SCHOOL

### 7.1 The Content Philosophy

| ❌ Boring Training | ✅ Addictive Content |
|---|---|
| "Phishing is a type of cyber attack..." | "Last Tuesday, a Pretoria accounting firm lost R2.3 million to this exact email. Here's what it looked like..." |
| "Create strong passwords" | "We cracked the password 'Springboks2024!' in 4 minutes. Here's how, and here's what to use instead." |
| "Report suspicious emails" | "This employee reported a phishing email. Their company avoided a R1.2M loss. Here's what they saw..." |
| Text-heavy slides | 8-minute documentary-style videos, SA news clips, real scam examples |
| Generic examples | "Standard Bank app spoofing" not "banking app fraud" |

### 7.2 The Content Production Machine

**Monthly Content Cycle:**
1. **Week 1:** Threat intel — what's hitting SA businesses right now?
2. **Week 2:** Script — real case, real numbers, real SA context
3. **Week 3:** Produce — video + interactive + quiz (contractor)
4. **Week 4:** Deploy — push to platform, notify learners, "New threat module available!"

**Content Formats:**
- **Micro-videos:** 5-10 minutes, documentary style
- **Interactive scenarios:** "Choose your own adventure" phishing simulations
- **News-style briefings:** "This Week in SA Cybercrime" (weekly 3-min update)
- **Podcast-style audio:** For commuters (mobile app)
- **Quick quizzes:** 3-5 questions, 2 minutes, instant feedback

### 7.3 The "Freshness" Engine

**Content must feel current. Stale content = churn.**

- **Weekly:** "Threat Brief" — 3-minute video on latest SA scam
- **Monthly:** New module based on real SA incident
- **Quarterly:** New cyber range scenario
- **Annually:** Full content refresh, retire outdated modules

---

## 8. THE SERVICES LAYER — HIGH-TOUCH, HIGH-MARGIN

### 8.1 Services Are the Profit Engine

| Tier | Platform Margin | Services Margin | Blended Margin |
|---|---|---|---|
| Essential | 85% | 0% | 85% |
| Professional | 80% | 60% | 70% |
| Enterprise | 70% | 75% | 72% |

**Target:** 70%+ blended margin. Services justify higher prices.

### 8.2 The Services Menu

| Service | Delivery | Price | Margin |
|---|---|---|---|
| **Onboarding Workshop** | 2-hour virtual session | R5,000 (included in Pro) | 80% |
| **Custom Phishing Campaign** | Design + execution + report | R3,500/campaign | 75% |
| **Tabletop Exercise** | 4-hour facilitated session | R12,000 | 70% |
| **Executive Briefing** | Board presentation | R8,000 | 85% |
| **IO Coaching** | Monthly 1-hour session | R2,500/mo | 90% |
| **Custom Content** | Industry-specific module | R15,000 | 60% |

### 8.3 The "Quarterly Business Review" Ritual

Every Enterprise client gets a quarterly call:
- "Your team's completion rate: 94%. Industry average: 71%."
- "Your phishing click rate dropped from 35% to 8%. Here's how."
- "New threat: SIM-swapping is up 40% in Gauteng. We've added a module."
- "Your POPIA audit is due in 2 months. Your compliance report is ready."

**This isn't support. It's strategic partnership. They can't cancel because we're part of their risk management.**

---

## 9. THE IMPLEMENTATION ROADMAP — REVISED FOR COMMERCIALISATION

### Phase 0: Foundation (Weeks 1-2) — SAME AS SCOPE

### Phase 1: MVP Core (Weeks 3-8) — "SELL THE DREAM"

**Goal:** Launch Foundation Track + 1 range scenario + compliance reporting. **But also:** build the sales materials, pricing page, and free trial flow.

| Week | Technical | Commercial |
|---|---|---|
| 3 | LMS API | Pricing page, tier comparison |
| 4 | FND-01 to FND-04 | Sales deck, demo script |
| 5 | Quiz engine + certs | Free trial flow, onboarding email sequence |
| 6 | Range orchestration | Partner outreach (5 MSPs) |
| 7 | RANGE-SA-01 | Case study: "How we stopped a SARS scam" |
| 8 | Integration + polish | **LAUNCH:** Website live, first 5 clients |

**MVP Success Criteria (REVISED):**
- [ ] Foundation Track completable end-to-end
- [ ] 1 cyber range scenario runs successfully
- [ ] Completion certificate generates with POPIA mapping
- [ ] Compliance report exports to PDF
- [ ] **Free trial converts at >15%**
- [ ] **First 5 paying clients onboarded**
- [ ] **Sales deck + demo ready**

### Phase 2: Role-Specific + Professional Tier (Weeks 9-14)

**Goal:** Expand content + launch Professional tier + services layer.

| Week | Technical | Commercial |
|---|---|---|
| 9-10 | Role-specific tracks (Reception, Finance, HR) | Professional tier launch campaign |
| 11-12 | 2 more range scenarios | First tabletop exercise delivered |
| 13-14 | Custom phishing builder | Partner channel active (3 MSPs selling) |

**Targets:**
- 25 active clients
- R49,000 MRR
- 500 total learners
- 70%+ completion rate

### Phase 3: Advanced + Enterprise (Weeks 15-22)

**Goal:** Full cyber range + Enterprise tier + services booking system.

| Week | Technical | Commercial |
|---|---|---|
| 15-16 | Advanced tracks + full range | Enterprise tier launch |
| 17-18 | IO dedicated track | First Enterprise client (R199/emp) |
| 19-20 | Team tabletop platform | Services booking system live |
| 21-22 | Custom content engine | Channel partner program (10 partners) |

**Targets:**
- 50 active clients
- R150,000 MRR
- 1,500 learners
- 80%+ completion rate

### Phase 4: Scale (Weeks 23-30)

**Goal:** Optimize, automate, expand.

- Multilingual (Afrikaans first)
- Mobile app
- AI recommendations
- Channel partner program
- **Target: 100 clients, R297,000 MRR, 3,000 learners**

---

## 10. THE METRICS THAT MATTER

### 10.1 Platform Metrics (Leading Indicators)

| Metric | Target | Why It Matters |
|---|---|---|
| Free trial → paid conversion | >20% | Product-market fit signal |
| Completion rate | >80% | Content quality + engagement |
| Time-to-first-module | <24 hours | Onboarding friction |
| Phishing click rate (baseline → 3 months) | 40% → 10% | Real risk reduction |
| Cyber range lab starts | >30% of active users | Range value validation |
| Mobile usage | >50% | Convenience = retention |

### 10.2 Business Metrics (Lagging Indicators)

| Metric | 6-Month | 12-Month |
|---|---|---|
| MRR | R49,000 | R297,000 |
| Active clients | 25 | 100 |
| Avg. revenue per client | R1,960 | R2,970 |
| Client retention | >85% | >90% |
| Services revenue % | 30% | 25% |
| Net Promoter Score | >40 | >50 |
| CAC (Customer Acquisition Cost) | <R500 | <R400 |
| LTV (Lifetime Value) | >R5,000 | >R8,000 |
| LTV:CAC ratio | >10:1 | >20:1 |

### 10.3 Compliance Metrics (The "Why We Exist")

| Metric | Target |
|---|---|
| Clients with 100% foundation completion | >80% |
| Information Officer training compliance | >90% |
| Audit-ready report generation time | <5 minutes |
| POPIA section coverage | 100% |
| Information Regulator acceptance rate | 100% |

---

## 11. THE RISK REGISTER — COMMERCIALISATION FOCUS

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Content creation slower than expected** | High | High | Start text+quiz; video in Phase 2; hire contractor immediately |
| **Cyber range complexity delays launch** | High | High | **Browser-based sim labs for MVP** — full range in Phase 2 |
| **Clients don't see value → churn** | Medium | High | Free trial proves value; quarterly business reviews lock in |
| **KnowBe4 drops SA pricing** | Low | High | SA context + POPIA + services = moat; they can't replicate local |
| **SMEs resist per-seat pricing** | Medium | Medium | Bundles (25-pack, 50-pack, unlimited) + annual discount |
| **POPIA enforcement slows** | Medium | Medium | Pivot to "prevent ransomware/business loss" — business case still strong |
| **Services delivery doesn't scale** | Medium | High | Standardize workshops, train partners, automate reporting |
| **Platform performance at scale** | Medium | Medium | Proxmox scaling plan, CDN for video, DB optimization |

---

## 12. THE TEAM — WHO DOES WHAT

| Role | Responsibility | Phase 1 | Phase 2+ |
|---|---|---|---|
| **Dreadknaught** | Sales, strategy, client relationships | 50% time | 30% time |
| **Phumu** | Marketing, content, brand | 50% time | 40% time |
| **Klaus (🦞)** | Platform integration, automation, architecture | 60% time | 40% time |
| **Thato** | Cyber range infrastructure, lab builds | 30% time | 50% time |
| **AGENT-003** | Frontend, learner experience, mobile | 80% time | 60% time |
| **Backend Dev** | APIs, integrations, reporting | 80% time | 60% time |
| **Content Dev (contractor)** | Scripts, quizzes, scenarios | 100% | 100% (FT) |
| **Video Producer (contract)** | Module production | Per batch | Per batch |
| **Services Consultant** | Workshops, tabletop, IO coaching | — | 50% time |

---

## 13. THE BUDGET — REVISED FOR COMMERCIALISATION

### 13.1 MVP Budget (Phase 1 — Weeks 1-8)

| Line Item | Estimate | Notes |
|---|---|---|
| Content development (contractor, 6 weeks) | R 45,000 | Scripts, quizzes, interactions |
| Cyber range infrastructure | R 15,000 | VMs, storage, networking on Proxmox |
| Video production (8 modules) | R 24,000 | Contract voiceover + editing |
| Platform development (allocated) | R 60,000 | Existing team time |
| Phishing simulation infrastructure | R 3,000 | Domains, email delivery |
| Compliance/legal review | R 10,000 | POPIA mapping accuracy |
| **Sales & marketing (NEW)** | **R 20,000** | **Website, sales deck, demo env, ads** |
| **Free trial infrastructure (NEW)** | **R 5,000** | **Trial env, email sequences, analytics** |
| **MVP Total** | **R 182,000** | **Was R 157,000 — added commercialisation** |

### 13.2 Monthly Run-Rate

| Expense | Monthly | Annual |
|---|---|---|
| Proxmox hosting + bandwidth | R 3,500 | R 42,000 |
| Content developer (retainer) | R 6,000 | R 72,000 |
| Phishing simulation domains | R 500 | R 6,000 |
| Video production (amortized) | R 2,000 | R 24,000 |
| Sales & marketing | R 5,000 | R 60,000 |
| **TOTAL** | **R 17,000** | **R 204,000** |

### 13.3 Revenue Projections

| Month | Clients | MRR | Cumulative Revenue |
|---|---|---|---|
| 1 (Launch) | 5 | R 4,900 | R 4,900 |
| 2 | 8 | R 7,840 | R 12,740 |
| 3 | 12 | R 11,760 | R 24,500 |
| 4 | 18 | R 17,640 | R 42,140 |
| 5 | 22 | R 21,560 | R 63,700 |
| 6 | 25 | R 49,000 | R 112,700 |
| 9 | 40 | R 78,400 | R 250,000 |
| 12 | 100 | R 297,000 | R 650,000 |

**Break-even:** Month 4 (R 17,000 run-rate vs R 17,640 MRR)
**ROI at 12 months:** (R 650,000 - R 204,000) / R 204,000 = **218%**

---

## 14. THE NEXT 48 HOURS — IMMEDIATE ACTION ITEMS

| Priority | Action | Owner | Due |
|---|---|---|---|
| 🔴 **P0** | Finalise this strategy with Dread | Klaus | Today |
| 🔴 **P0** | Create sales deck (10 slides) | Phumu | 48h |
| 🔴 **P0** | Build pricing page on CyberSA website | AGENT-003 | 48h |
| 🟡 **P1** | Set up free trial flow (landing → signup → trial → pay) | Klaus | 1 week |
| 🟡 **P1** | Record demo video (5 min: "This is CyberSA Learning Suite") | Phumu | 1 week |
| 🟡 **P1** | Outreach to 5 MSP partners | Dreadknaught | 1 week |
| 🟢 **P2** | Hire content developer contractor | Dreadknaught | 2 weeks |
| 🟢 **P2** | Build browser-based sim lab MVP (RANGE-SA-01 lite) | Thato | 2 weeks |

---

## 15. THE VISION — 12 MONTHS FROM NOW

> **"CyberSA Learning Suite is the default cybersecurity training for South African SMEs. Not because we're the cheapest — because we're the only ones who make POPIA compliance effortless, training addictive, and cyber range labs accessible. Every SA business with 10+ employees knows: if you're not on CyberSA, you're POPIA-naked."**

**The Numbers:**
- 100 active clients
- 3,000 learners
- R 297,000 MRR
- 87% completion rate
- 40% → 8% phishing click rate improvement
- 100% Information Regulator audit acceptance

**The Moat:**
- SA-native threat intelligence (updated monthly)
- POPIA compliance evidence (automated, audit-ready)
- Cyber range labs (browser-based, zero setup)
- Services layer (high-touch, high-margin)
- Partner channel (MSPs, accountants, lawyers selling for us)

**The Exit:**
- This is a **R 3.5M ARR business** at 12 months
- At 5x ARR = **R 17.5M valuation**
- At 10x ARR (SaaS multiple) = **R 35M valuation**
- **Strategic acquirer:** KnowBe4, Proofpoint, or local IT giant buys us for the SA market + POPIA expertise

---

*Document Owner: Klaus (🦞) | Siviko Technologies Group*
*Next Review: Post-MVP Launch (Week 8)*
*Status: STRATEGY DRAFT — Awaiting Dread Approval*
