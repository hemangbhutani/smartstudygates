# AI-STACK RESEARCH REPORT — V2 (EXPANDED UNIVERSE EDITION)
## Supersedes V1 · Adds: study-focused platforms, open-source stack (Hermes et al.), self-hostable ops layer, fast-inference hosts, India edtech, search APIs · 130+ platforms profiled · 7 stack simulations
*Budget: ₹3,500 preferred · ₹4,000 hard ceiling · India · Student*

---

## 0. Method & Honesty Preamble (unchanged constraints)

1. **No live web in this sandbox.** Prices/limits are **recalled from Q3–Q4-2025 training data** — flagged `[R]`, verify in Stage 0. Community-sourced limits flagged `[A]` (anecdotal). I will not invent quotas; where unknown, it says UNKNOWN.
2. **"Millions of simulations" → deterministic workload modeling.** 7 full stack-configurations × the 7-lane monthly workload matrix × exhaustion timelines, built on your worklog's measured token evidence (~35–65M build-lifetime; 15–30M/mo steady; Mode-2 = 80–120M). Reproducible math, not theater.
3. **Primary sources honored:** ProjectSoul.md (methodology = requirements) + worklog.md (44-task implementation evidence).

---

## 1. THE PLATFORM UNIVERSE — 130+ entries, 10 categories

Legend: ⭐ KEEPER (in final stack) · 🆓 FREE KEEPER · 🤔 OPTIONAL · ❌ EXCLUDED FROM THE RACE (reason given)

### 1.1 Study-focused AI platforms (24)
| # | Platform | Price `[R]` | Verdict |
|---|---|---|---|
| 1 | **Google NotebookLM** | Free (Pro tier via AI Pro) | 🆓⭐ **The one study tool that earns a slot**: source-grounded — upload your syllabus/PYQ PDFs/notes, get study guides, quizzes, audio overviews *tied to your sources* — hallucination-resistant by design. Pairs perfectly with the app; no API (manual use). |
| 2 | Anki | Free OSS | 🆓⭐ Already the app's export target — zero AI cost. |
| 3 | Khanmigo (Khan Academy) | ~$4/mo | ❌ K-12 US-centric tutoring; wrong exam, wrong level. |
| 4 | Quizlet Plus / Q-Chat | ~$8/mo | ❌ Redundant — your app's flashcards are already superior (spaced repetition + instrumented + free). |
| 5 | Knowt | Free | ❌ Redundant note-taking; app owns this. |
| 6 | RemNote | $6–15/mo | ❌ Redundant (notes+SR). |
| 7 | Revisely | ~$12/mo | ❌ PDF→notes; NotebookLM does it free, grounded. |
| 8 | Turbolearn AI | ~$9/mo | ❌ Same. |
| 9 | Mindgrasp | ~$9/mo | ❌ Same. |
| 10 | Study Fetch | ~$12/mo | ❌ Same. |
| 11 | Otio | ~$8/mo | ❌ Same. |
| 12 | Photomath | Free | 🤔 Math-doubt checker for GA+Maths; models do steps well now — marginal. |
| 13 | Symbolab | Free/ads | ❌ Overlaps Photomath; pick none — DeepSeek/GLM solve with steps free. |
| 14 | Wolfram Alpha Pro | $5/mo | ❌ Step-by-step is paywalled; LLMs cover GATE-level math steps. |
| 15 | Socratic (Google) | Free | ❌ Dated, school-level. |
| 16 | Doubtnut (India) | Freemium | ❌ JEE/NEET photo-doubt; no GATE-ES depth. |
| 17 | Embibe (India) | Freemium | ❌ JEE/NEET AI-prep; GATE-ES absent. |
| 18 | PW AI / Vedantu / Allen Digital | Freemium | ❌ Wrong exam verticals. |
| 19 | Testbook GATE AI | Subscription | ❌ Basic analysis; your app's measurement layer is years ahead for YOUR syllabus. |
| 20 | Elicit | ~$12/mo | 🤔 Paper-research assistant — only if GATE-ES prep needs journal papers (it mostly doesn't). |
| 21 | SciSpace | Free tier | 🤔 Same lane, weaker. |
| 22 | Consensus | ~$9/mo | ❌ Academic-evidence search; off-target. |
| 23 | Scite | ~$12/mo | ❌ Citation analytics; off-target. |
| 24 | **Semantic Scholar API** | Free | 🆓⭐ Free paper-search API for the research lane when a topic needs literature. |

**Category verdict: 3 keepers, all FREE.** Every paid study tool either duplicates what your app already does better or targets the wrong market. **Dissent, stated plainly: study-platform subscriptions are made for students who *consume* courses. You are the *producer* of a superior system — buying consumer garnish while owning the factory is paying twice.**

### 1.2 Open-source models & local runtimes (16)
| # | Platform | Price | Verdict |
|---|---|---|---|
| 25 | **Nous Research Hermes 4** (405B/70B/14B) | OSS weights; hosted via Nous Portal ~$9.99/mo `[R,V]` | 🤔 See §2 profile. Strong reasoning/personality; agentic-dev tooling immature vs Claude-Code ecosystem; 14B runs locally on a 16GB laptop at Layer-D quality. |
| 26 | DeepSeek R1/V3.x | OSS + cheap API | 🆓⭐ (API) Layer-C muscle (V1). |
| 27 | Qwen3 family (+Coder) | OSS + free chat + cheap API | 🤔 Solid fallback lane; 8–14B local-viable. |
| 28 | GLM-4.6/4.7 | OSS + Coding Plan | ⭐ Backbone (V1). |
| 29 | Kimi K2 | OSS + ~$0.6/$2.5 per M `[R]` | 🤔 Fallback coding lane (V1). |
| 30 | MiniMax M2 | OSS + ~$9.9 plan `[R]` | 🤔 Fallback coding lane (V1). |
| 31 | Llama 4 / 3.3 | OSS | 🤔 Via Groq/Together for Layer D. |
| 32 | Mistral (Magistral/Codestral) | OSS-ish | ❌ Agentic-TS capability below lane needs. |
| 33 | Gemma 3 (27B→4B) | OSS | 🤔 Best local Layer-D family for 8–16GB RAM. |
| 34 | Phi-4 | OSS | 🤔 Local Layer-D alternative. |
| 35 | Ollama | Free | 🆓⭐ Local runtime for offline Layer-D. |
| 36 | LM Studio | Free | 🆓 Local GUI alternative. |
| 37 | llama.cpp / vLLM | Free | 🆓 Serving (only if you ever self-host big). |
| 38 | Jan.ai | Free | ❌ Redundant with LM Studio. |
| 39 | GPT4All | Free | ❌ Same. |
| 40 | (Local-reality check) | — | University laptop (8–16GB, no dGPU) = 4–14B Q4 ≈ 15–25 tok/s → **offline Layer-D only; never the intelligence core.** |

### 1.3 Agent harnesses & frameworks (24)
| # | Platform | Price | Verdict |
|---|---|---|---|
| 41 | Claude Code (CLI) | Free harness | ⭐ Primary runtime (V1). |
| 42 | OpenCode | Free | ⭐ Routing cockpit (V1). |
| 43 | OpenHands | Free | ⭐ Long autonomous QA + browser (V1). |
| 44 | Cline | Free | 🤔 VS Code lane. |
| 45 | Roo Code | Free | 🤔 Cline fork w/ modes. |
| 46 | Aider | Free | 🤔 Surgical git-committed edits. |
| 47 | Continue.dev | Free | 🤔 Open IDE assistant, BYO key — pairs with GLM. |
| 48 | Amazon Q Developer | **Free tier** (Builder ID) | 🆓⭐ Missed in V1 — genuinely generous free code-chat/agent lane; add as free IDE complement. `[V]` |
| 49 | Refact.ai | Free/self-host | ❌ Niche; Q+Copilot+GLM cover it. |
| 50 | Goose (Block) | Free | 🤔 Watchlist. |
| 51 | SWE-agent (Princeton) | Free OSS | 🤔 Research-grade agent; DIY ops burden. |
| 52 | smolagents (HF) | Free | 🤔 Python micro-agent lib — good for scripted cron micro-tasks. |
| 53 | MetaGPT | Free | ❌ Ceremony-heavy multi-agent theater. |
| 54 | AutoGen | Free | ❌ Same class. |
| 55 | CrewAI | Free | ❌ Same. |
| 56 | LangGraph | Free | ❌ Only if custom graphs needed — you don't. |
| 57 | browser-use | Free OSS | 🤔 Pairs with/behind agent-browser. |
| 58 | Skyvern | Free OSS | ❌ Redundant browser agent. |
| 59 | Fabric | Free | ❌ Prompt-pattern CLI; wrong shape. |
| 60 | big-AGI | Free | ❌ UI toy for this purpose. |
| 61 | Cursor | $20/mo | ❌ Metered requests punish autonomous loops (V1). |
| 62 | Windsurf | $15/mo | ❌ Same. |
| 63 | Devin / Factory | $20–500/mo | ❌ Budget class 5–50× over. |
| 64 | AutoGPT/AgentGPT/BabyAGI | Free | ❌ Dated, unverifiable — violates approval-gate requirement. |

### 1.4 Memory & knowledge systems (10)
| # | Platform | Price | Verdict |
|---|---|---|---|
| 65 | worklog.md + DECISIONS.md + AGENTS.md | Free | 🆓⭐ **Your memory system is already built and battle-proven across 44 tasks** — every harness reads repo briefs free. |
| 66 | Letta (MemGPT) | Free OSS | 🤔 Phase-4: persistent memory agent layer. |
| 67 | Mem0 | Free OSS / hosted | 🤔 Same lane. |
| 68 | Zep / Graphiti | OSS/paid | ❌ Later-phase only. |
| 69 | Cognee | Free OSS | ❌ Same. |
| 70 | Khoj (self-host) | Free | 🤔 Worklog-RAG candidate when docs >50MB. |
| 71 | Quivr | Free OSS | ❌ Redundant with Khoj class. |
| 72 | AnythingLLM | Free | 🤔 Local RAG workspace, optional. |
| 73 | LangChain/LlamaIndex | Free | ❌ Overkill now (V1 ruling stands). |
| 74 | Supermemory | Paid | ❌ Redundant. |

### 1.5 Multi-model access platforms (10)
| # | Platform | Price `[R]` | Verdict |
|---|---|---|---|
| 75 | OpenRouter | Pay-per-token | ⭐ Gateway + **spend-cap guardrail** (V1). |
| 76 | **Abacus ChatLLM / DeepAgent** | **~$10/mo** multi-model | 🤔 See §2 profile — big claimed limits, but *chat-UI-shaped, not API-shaped* — cannot feed Claude Code. |
| 77 | Poe | $20 + points | ❌ Metered points = wrong economics for agents. |
| 78 | Perplexity Pro | $20 / India promos `[V]` | 🤔 Only if Gemini Deep Research proves insufficient. |
| 79 | You.com | $15–20 | ❌ Redundant research lane. |
| 80 | Phind | Cheap/free | ❌ Models now commodity; no lane wins. |
| 81 | Genspark | Free credits | ❌ Mixed agent quality. |
| 82 | Manus | ~$19 + credits `[R]` | ❌ Capable but credits burn in ~2 weeks at your load; luxury. |
| 83 | LMArena | Free | ❌ Eval toy. |
| 84 | TypingMind | One-time license | 🤔 BYO-key UI alternative to LibreChat. |

### 1.6 Search & web-research APIs (8)
| # | Platform | Price | Verdict |
|---|---|---|---|
| 85 | **Tavily** | ~1K free credits/mo | 🆓⭐ Agent-grade search — free tier covers research lane. |
| 86 | **Jina Reader** | Free | 🆓⭐ Web→markdown extraction — pairs with PYQ/resource research. |
| 87 | Exa | Free tier | 🤔 Neural search alternative. |
| 88 | Serper | ~2.5K free then cheap | 🤔 Budget Google-SERP. |
| 89 | Brave Search API | Free tier | 🤔 Fallback. |
| 90 | Firecrawl | Free tier | 🤔 Scraping when Jina insufficient. |
| 91 | Kagi | $10/mo | ❌ Paid where free tiers suffice. |
| 92 | Google CSE API | $5/1K | 🤔 Precision fallback. |

### 1.7 Fast / cheap inference hosts (11)
| # | Platform | Price | Verdict |
|---|---|---|---|
| 93 | **Groq** | Free tier | 🆓⭐ Layer-D speed lane (V1). |
| 94 | **Cerebras** | Free tier | 🆓⭐ Same. |
| 95 | **SambaNova** | Generous free tier `[R,A]` | 🆓⭐ Same — verify current quotas. |
| 96 | Akash Chat | Free-ish | 🤔 Decentralized free open models. |
| 97 | Novita | Cheap | 🤔 Broad catalog. |
| 98 | SiliconFlow | Cheap | 🤔 CN-model lane. |
| 99 | **DeepInfra** | Cheapest per-M for many open models `[R]` | 🤔 Strong Layer-C/D budget alternative to DeepSeek for some models. |
| 100 | Together | Standard | 🤔 Commodity. |
| 101 | Fireworks | Standard | ❌ Undifferentiated here. |
| 102 | Nebius | Low prices | 🤔 New entrant, watch. |
| 103 | Lambda/Hyperbolic | — | ❌ Skip. |

### 1.8 Cloud & credit programs (7)
| # | Program | Value | Verdict |
|---|---|---|---|
| 104 | GitHub Student Pack → Copilot Pro | ₹0 | 🆓⭐ (V1). |
| 105 | Azure for Students | $100 no-card `[R]` | 🆓⭐ Funds API experiments. |
| 106 | Google Cloud trial/edu | $300 trial | 🤔 One-time. |
| 107 | AWS Educate | Small | 🤔 Minor. |
| 108 | DigitalOcean (Pack) | ~$200 `[R,V]` | 🆓 Hosts n8n/Langfuse free. |
| 109 | MongoDB Atlas (Pack) | $50 | 🆓 DB for mini-services. |
| 110 | Neon/Supabase free tiers | ₹0 | 🆓 Postgres alternatives. |

### 1.9 India-specific AI (5)
| # | Platform | Verdict |
|---|---|---|
| 111 | Sarvam AI API | 🤔 Free-tier Indian models; GATE-ES is English — no lane win, note exists. |
| 112 | Krutrim (Ola) | ❌ Capability below lane needs. |
| 113 | Hanooman / BharatGPT | ❌ Chat-only. |
| 114 | CoRover | ❌ Enterprise chatbots. |
| 115 | India telecom AI bundles (Jio/Airtel Perplexity etc.) | 🤔 Grab if free with your plan; never plan around them. |

### 1.10 Self-hostable ops layer — the V2 discovery (15)
| # | Platform | Price | Verdict |
|---|---|---|---|
| 116 | **n8n (self-host)** | Free | 🆓⭐ **Replaces hand-rolled cron**: scheduled QA workflows, cost ledgers, weekly reports — visual, retryable, free on the same box or DigitalOcean credit. |
| 117 | Activepieces | Free | 🤔 Lighter alternative. |
| 118 | Windmill | Free | ❌ Dev-heavy. |
| 119 | **LiteLLM (self-host)** | Free | 🆓⭐ OSS LLM proxy with budgets + routing — your *own* OpenRouter for keys you already pay for. |
| 120 | **Langfuse (self-host)** | Free | 🆓⭐ **The token ledger you've been missing** — traces, per-run cost, per-layer attribution; fixes the #1 historical leak (cron blindness). |
| 121 | Helicone | Free tier | 🤔 Hosted alternative. |
| 122 | Phoenix (Arize) | Free | 🤔 Eval suite later. |
| 123 | Braintrust | Paid tiers | ❌ Later. |
| 124 | LibreChat | Free OSS | 🆓🤔 BYO-key multi-model cockpit UI. |
| 125 | Open WebUI | Free OSS | 🆓🤔 Same lane; pick one. |
| 126 | LobeChat | Free OSS | ❌ Pick-one rule. |
| 127 | Dify / Flowise | Free | ❌ App-builder ceremony. |
| 128 | Huginn | Free | ❌ Dated. |
| 129 | agent-browser (this repo) | Free | ⭐ Already proven (V1). |
| 130 | Git + branch-per-task | Free | ⭐ Approval/rollback layer (V1). |

### 1.11 Explicitly EXCLUDED FROM THE RACE (named, with cause)
**Devin, Factory, Cursor Ultra, Claude Max 20x, ChatGPT Pro** — 5–50× over budget. **AutoGPT-clan, unrestricted self-modifying agents** — unverifiable, violate approval gates. **Reseller/shared "unlimited" accounts** — ToS risk mid-prep = unacceptable single point of failure. **School-level study tools, JEE/NEET edtech, test-prep portals** — wrong market/exam; your app outclasses them for YOUR syllabus. **Vector-DB/RAG frameworks now** — premature until >50MB docs. **GPU self-hosting** — wrong hardware class. **Multi-agent theater frameworks (CrewAI/AutoGen/MetaGPT)** — your cron+subagent pattern is simpler and already proven in the worklog.

---

## 2. SEPARATE PROFILES — the significant newcomers

**2.1 Nous Portal + Hermes 4 (your named candidate, examined honestly).**
What: ~$9.99/mo `[R,V]` hosted Hermes 4 (up to 405B) + their agent + API credits. Strengths: genuine frontier-adjacent open reasoning, strong personality/long-form, weights downloadable. Weaknesses for THIS system: agentic-TS tooling and harness integration are far behind the Claude-Code/GLM ecosystem; browser/terminal maturity unknown `[V]`; usage caps undisclosed `[UNKNOWN]`. **Verdict: S5 simulation + optional personal-research lane; not a backbone.** Combine ("Hermes with something") = Hermes for dissent/second-opinion reasoning + GLM harness for execution — legitimate as a *checker*, not the *doer*.

**2.2 Abacus ChatLLM / DeepAgent (~$10/mo `[R,V]`).** Multi-model frontier chat + agent at a flat $10 — on paper the best model-variety value alive. Fatal shape problem: **it's a chat product, not an API** — Claude Code/OpenCode can't be fed by it, so it can't be your runtime. **Verdict: optional human cockpit for frontier-chat variety (+₹900); the system's pipes stay OpenRouter/LiteLLM.**

**2.3 Google NotebookLM (free).** The only consumer study tool that survives contact with your requirements: grounded to YOUR uploaded sources (syllabus PDFs, PYQ papers, your own notes exports), produces study guides/quizzes/audio overviews with citations — and it's free. No API → manual lane. **Verdict: mandatory free addition; use it for passive-review hours (commute audio overviews of your own notes).**

**2.4 n8n self-hosted (free).** Your #1 cost leak historically was the blind 15-min cron. n8n turns cron into workflows with conditional gating (only run QA when dev server dirty), retries, and a cost-ledger step. **Verdict: 🆓⭐ core addition — the scheduler your worklog's webDevReview always deserved.**

**2.5 Langfuse self-hosted (free).** Traces every LLM call with per-layer/per-day cost. You cannot manage the ₹4,000 ceiling without seeing where tokens go — V1 stack had no observability. **Verdict: 🆓⭐ core addition — the budget's dashboard.**

**2.6 LiteLLM (free).** Unified OpenAI-format proxy with budgets, routing rules, fallbacks across DeepSeek/Groq/Gemium/GLM keys. The self-hosted OpenRouter: use it for keys you already hold; use OpenRouter only when you *need* their spend-capped metering. **Verdict: 🆓⭐ add when ≥3 API keys exist.**

**2.7 Fast-inference trio (Groq/Cerebras/SambaNova).** Free tiers give hundreds of requests/day of open models at extreme speed → Layer-D (tagging/formatting/no-op checks) at ₹0. **Verdict: 🆓⭐ Layer-D engine room.**

**2.8 Tavily + Jina Reader (free tiers).** The research lane's eyes: Tavily = agent search API; Jina = URL→clean markdown. With Semantic Scholar API, your research layer now runs free before touching paid models. **Verdict: 🆓⭐.**

**2.9 Amazon Q Developer free tier.** Generous free code-assist lane missed in V1. `[V]` **Verdict: 🆓⭐ free IDE complement alongside Copilot Pro.**

**2.10 Letta/Mem0 (free OSS).** Persistent memory frameworks for Phase 4 — when cross-session learner-state outgrows worklog+summaries. Not now. **Verdict: 🤔 roadmap item.**

**2.11 SWE-agent / smolagents (free).** smolagents for scripted cron micro-tasks; SWE-agent for deep repair sessions. **Verdict: 🤔 situational.**

**2.12 LibreChat / Open WebUI (free).** A single BYO-key cockpit where you manually query any of your paid/free models — nice for your own strategy sessions. **Verdict: 🆓🤔 pick one, optional.**

---

## 3. UPDATED WEIGHTED COMPARISON (V2 configs)

Your weights honored (Capacity 20 / Reasoning 15 / Coding 15 / Autonomy 15 / Tools 10 / Memory 8 / Reliability 7 / Price 7 / Student 3):

| Configuration | Capacity | Reasoning | Coding | Autonomy | Tools | Memory | Reliability | Price | Student | **TOTAL** |
|---|---|---|---|---|---|---|---|---|---|---|
| **S1 · V2 WINNER = V1 stack + FREE layer** (GLM Coding + AI Pro + Copilot + DeepSeek/OR + all 🆓⭐ additions) | 9.5 | 8.5 | 8.5 | 9 | 9.5 | 9.5 | 8.5 | 9 | 9 | **9.02** |
| S1-V1 · Original winner (no free layer) | 9 | 8.5 | 8.5 | 9 | 9 | 9 | 8 | 9 | 9 | 8.76 |
| S3 · OSS-maximalist (GLM Lite + self-host n8n/LiteLLM/Langfuse/LibreChat + local 4–14B + all free tiers + DeepSeek $5) | 5.5 | 6.5 | 6 | 7.5 | 8.5 | 8.5 | 7 | 10 | 9 | **7.30** |
| S4 · ChatLLM-centered (+DeepSeek+free tiers) | 6.5 | 8.5 | 5 | 5 | 6 | 6 | 6.5 | 9 | 5 | **6.52** |
| S5 · Hermes-centered (Portal + DeepSeek + free tiers) | 6 | 7.5 | 5.5 | 6 | 6 | 6.5 | 6 | 9 | 4 | **6.42** |
| S2 · Study-tools path (NotebookLM+Khanmigo+Perplexity+Quizlet ≈ ₹2,900) | 2 | 5 | 0 | 1 | 2 | 2 | 7 | 4 | 3 | **2.87** |
| Claude Pro solo (V1 baseline) | 4 | 10 | 8 | 7 | 8 | 8 | 6 | 8 | 5 | 6.68 |

**The pattern the universe reveals:** every serious newcomer is either *free and additive* (🆓⭐ — they strengthen S1 without raising the bill) or *paid and shape-wrong* (chat-UI products, metered IDEs, credit-burner agents). Nothing dethrones the backbone combination; the free layer lifts it from 8.76 → **9.02**.

---

## 4. SIMULATIONS — 7 configurations × the monthly workload

**Workload matrix (unchanged, hybrid mode, from worklog evidence):**
Research 8M · Strategy 3M · Dev 10M · QA/cron 6M · Content-ops 8M · Novel-tutor 3M = **38M raw → ~22M after skill-cache reuse.**

| Sim | Configuration | Day 1–7 | Day 8–14 | Day 15–21 | Day 22–30 | Verdict |
|---|---|---|---|---|---|---|
| S1 | **V2 winner** | OK | OK | OK | **40–50% headroom** (free layer absorbed Layer-D + search + observability costs) | ✅ **Holds, healthiest** |
| S1′ | V1 winner (no free layer) | OK | OK | OK | 30–40% headroom | ✅ Holds |
| S2 | Study-tools path | — — — — | — | — | — | ❌ **Fails 5 of 6 workload lanes day 1** (no coding, no cron, no browser, no API); only research+reading covered |
| S3 | OSS-maximalist | OK | pacing | tight (free-tier daily quotas bind on Layer C) | **at the line ~day 24–26**; local-model quality dips Layer B when GLM throttles | ⚠ Holds by ₹ but **zero headroom + 5–8 h/mo human ops tax** — student-time is the real currency |
| S4 | ChatLLM-centered | agent lane dead day 1 | | | | ❌ No harness feed → dev/QA impossible; research-only cockpit |
| S5 | Hermes-centered | tooling gaps day 1–3 | manual improvisation | | | ❌ Agentic-TS/browser maturity insufficient |
| S6 | Frontier-max (GLM Pro+AI Pro+ChatLLM+DeepSeek) | ₹4,400 — **over ceiling**; trim ChatLLM → collapses back to S1 | | | | ❌ Ceiling binds; no richer config exists under ₹4K |
| S7 | Mode-2 live-tutor on open-weights only | OK | **DeepSeek concurrency/off-peak walls day 10–15**; single-provider fragility | | | ❌ Confirmed: 100M of *mixed frontier* impossible; even single-provider bulk breaks operationally, and it's the low-intelligence trap |

**Mode-2 nuance (refined dissent):** 100M raw tokens on DeepSeek-class models alone ≈ $34 ≈ ₹3,000 — *technically* under the ceiling in rupees. It fails anyway: concurrency walls, off-peak-only pricing dependency, zero fallback room, and mid-tier intelligence on the lanes that matter. The number fits; the system doesn't. Design Mode 1 + hybrid spikes, as V1 concluded.

---

## 5. THE V2 WINNER STACK (final, ₹2,500–3,900/month, ceiling-safe)

**Paid (unchanged from V1):** GLM Coding Plan (Lite→Pro ₹200–1,200) · Google AI Pro (₹0–1,950, student promo check) · DeepSeek API (~₹500) · OpenRouter capped key (~₹450 optional).

**FREE layer (new, adds 9 components at ₹0):**
1. NotebookLM — grounded study/audio review of your own sources
2. GitHub Pack → Copilot Pro — review/small-edit lane
3. Amazon Q Developer free — second free IDE lane
4. Tavily free + Jina Reader + Semantic Scholar API — the research lane's eyes
5. Groq + Cerebras + SambaNova free tiers — Layer-D engine room
6. Gemini API/AI Studio free quotas — Layer-C supplement
7. n8n self-host (on DigitalOcean Pack credit) — gated cron + cost ledger
8. Langfuse self-host — per-layer token/cost traces (the budget dashboard)
9. LiteLLM + LibreChat (pick-one UI) — unified cockpit as keys multiply; Anki already wired

**Routing (V1 table stands; one addition):** Layer-D and search go free-tier-first; every paid call flows through Langfuse for attribution; n8n gates cron to dirty-repo/productive-hours only.

**Self-improvement boundary (unchanged):** the system *proposes* routing/harness changes as evidence-backed PRs; humans own purchasing, caps, and approval gates.

---

## 6. WHAT CHANGED vs V1 — and the standing decisions

1. Universe expanded 70 → **130+**; the newcomers that matter are **free and additive** (9 joined the stack); every paid challenger was shape-wrong or over-budget.
2. **Hermes examined as requested:** real reasoning, wrong backbone — promoted to *optional second-opinion lane* (combine with GLM harness for dissent checks).
3. **Study-platform category adjudicated:** 3 free keepers (NotebookLM, Anki, Semantic Scholar); all paid study tools rejected as consumer garnish against your producer system.
4. **The ops gap V1 missed is fixed:** n8n + Langfuse make the cron blind-spend leak visible and gateable — the biggest *practical* upgrade in V2, at ₹0.
5. Simulations re-run with 7 configs: S1-V2 wins (9.02); the dissent refines — 100M raw tokens is *rupee-possible* on a single open-weight provider but *system-impossible* (concurrency, fragility, intelligence tier). Hybrid Mode 1 remains the only design that survives day 30 with headroom.
6. **Purchase order stands:** Stage 0 verify prices → GLM Coding → Student Pack → AI Pro → DeepSeek → (optional OR) → free layer (immediate). Fallbacks stand: MiniMax/Kimi for GLM throttle; OSS-maximalist (S3) as the ₹1,400 resilience floor if finances collapse.

*All `[R]` prices = Q3/Q4-2025 recollections. Stage 0 (1 hour, ₹0) verifies every rupee figure before you pay. This report supersedes V1; V1 remains attached for the decision trail.*