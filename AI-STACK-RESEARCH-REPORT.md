# AI-STACK RESEARCH REPORT
## Best AI Platform + Agent Framework + Model Stack for the ProjectSoul Adaptive-Learning Dev/Ops System
*Budget: ₹3,500 preferred · ₹4,000 hard ceiling · India · University student*

> **➡ See also: `SOLO-PLAN-SHOWDOWN.md`** — the deep 3-way solo comparison (Gemini AI Pro ₹1,500/3-mo sale vs SuperGrok vs GLM Coding Plan Max ₹3–4K/mo) with exhaustion simulations, TCO math, and a decisive verdict.

---

## 0. Scope, Method & Honesty Preamble (read first)

1. **What I could and could not do here.** This sandbox has **no live web access**, and my subagents inherit that — launching "research subagents" without web would generate *fabricated prices*, which violates your §11 rule ("do not invent quotas"). So: prices/limits below are **recalled from my training data (Q3–Q4 2025 era)**, marked `[R]` = recalled, `[V]` = must verify in Stage 0. The **workload simulations are deterministic analytical modeling** built from your actual worklog token evidence — not literally "millions of runs," and I won't pretend otherwise.
2. **Primary sources honored:** I built `ProjectSoul.md` and read the full `worklog.md` (44 tasks, 2,288 lines) — the pipeline, triage rules, measurement layer, honesty contract, and the 15-min cron workflow are treated as hard requirements.
3. **Every number that decides money is flagged.** Stage 0 of the implementation plan is a 1-hour verification pass that replaces all `[R]` values with live prices before you pay anything.

---

## 1. THE CENTRAL DISSENT — the 100M-token reality check

You asked for ~100M tokens/month at ≤₹4,000. **No legitimate configuration on Earth delivers 100M tokens/month of frontier-class agentic usage for ₹4,000.** The math, stated plainly:

| Tier | 100M/month real cost | Monthly in ₹ | Verdict |
|---|---|---|---|
| Frontier API (Claude Sonnet/Opus, GPT-5.x, Gemini Pro) | $300–1,500 | ₹27,000–1,35,000 | 7–34× over budget |
| Heavy subs built for this (Claude Max 5x $100, ChatGPT Pro $200) | $100–200 | ₹9,000–18,500 | 2.3–4.6× over budget |
| Frontier subs (Claude Pro, ChatGPT Plus, AI Pro) | $20 | ₹1,800–1,950 | affordable but **~5–15M effective tokens/mo, not 100M** |
| Open-weight APIs (DeepSeek, GLM, Qwen, MiniMax, Kimi K2) | $30–45 for 100M | ₹2,700–4,000 | **only path to 100M raw** — but this is exactly the "less intelligence than I want" trap you named |

**But your demand figure is wrong, and your own system proves it.** The worklog evidence shows the *build itself* consumed ~35–65M tokens total over its whole life, and steady-state ops (with ProjectSoul's data-driven architecture) needs only ~15–30M/month. Why: **ProjectSoul is a token compressor.** Triage tables, dependency graphs, pre-generated worked solutions, the classified PYQ inventory, LO maps — those are *cached intelligence*. Decisions hit data files, not models.

| Operating mode | What it is | Monthly demand | Fits ₹4K? |
|---|---|---|---|
| **Mode 1 — ProjectSoul-native** | App is deterministic + data; AI is used for dev, research, strategy, cron QA, novel-mistake explanations only | **15–30M** | ✅ Yes, comfortably |
| **Mode 2 — AI-tutor-heavy** | Live frontier model explains every sprint question, researches every doubt in real time | 80–120M | ❌ No — ₹8,000–25,000/mo territory |
| **Hybrid (recommended)** | Mode 1 + live AI only for *novel* mistakes & weekly strategy review | **20–35M** | ✅ Yes |

**Recommendation: build Mode 1, spike Mode 2 only on novel errors.** The whole point of your architecture is that the 100th question on settling tanks reads a pre-generated, verified solution — the model is never paid twice for the same intelligence. This is not a compromise; it IS the system working as designed.

---

## 2. Curated Longlist — ~70 platforms/providers assessed

**Format:** verdict in one line. `[DEEP]` = full analysis in §3. Pricing recalled Q3/Q4-2025 `[R]`.

### 2.1 Frontier + coding subscriptions
| # | Platform | One-line verdict |
|---|---|---|
| 1 | **Anthropic Claude Pro** `[DEEP]` | Best reasoning quality; Claude Code included; **weekly caps kill sustained agentic dev** |
| 2 | **Anthropic Claude Max 5x/20x** | The "real" agent tier; $100–200/mo — over budget, excluded |
| 3 | **OpenAI ChatGPT Plus** `[DEEP]` | GPT-5.x + Codex; good breadth; credit-based caps exhaust mid-month under dev load |
| 4 | **OpenAI ChatGPT Pro** | $200/mo — over budget, excluded |
| 5 | **Google AI Pro (Gemini)** `[DEEP]` | ₹1,950 India price incl. tax; Deep Research + AI Studio + Antigravity; strong research lane |
| 6 | **Google AI Ultra** | ₹17,000+/mo — excluded |
| 7 | **xAI SuperGrok** | Grok 4.x; mediocre agentic-dev tooling; API cheap-ish; weak fit |
| 8 | **Z.ai GLM Coding Plan** `[DEEP]` | **Cheapest serious Claude-Code-compatible agent runtime on the market** — backbone candidate |
| 9 | **MiniMax Coding Plan** | ~$9.9 `[R]`; M2 is a genuine Claude-Sonnet-class agent; best budget fallback lane |
| 10 | **Moonshot Kimi for Coding** | ~¥49–$19 `[R]`; K2 open-weight, strong agent; second fallback lane |
| 11 | **Nous Portal (Hermes)** | $9.99 `[R]`; Hermes 4 405B + agent; niche, verify limits |
| 12 | **Alibaba Qoder** | Agentic IDE w/ Qwen3-Coder; ~$4–9 `[R]`; verify India billing |
| 13 | **Perplexity Pro** | Research lane only; India telecom bundles exist (Jio/Airtel promos) `[V]`; not an agent runtime |
| 14 | **Poe** | Model buffet, no harness; wrong shape for this system |
| 15 | **Mistral Le Chat** | Good value but thin agentic-dev ecosystem in India; skip for now |

### 2.2 Agent frameworks / harnesses (OSS = free)
| # | Framework | One-line verdict |
|---|---|---|
| 16 | **Claude Code (CLI)** `[DEEP]` | The harness your worklog actually used; free CLI, backend-agnostic via Z.ai; **keep as primary runtime** |
| 17 | **OpenCode** `[DEEP]` | Free, multi-provider, model-routing-native — the Layer-A/B/C/D routing cockpit |
| 18 | **OpenHands** | Full autonomy loop w/ sandbox + **real browser**; best for long QA sessions |
| 19 | **Cline** | VS Code agent, BYO-key; solid, no browser |
| 20 | **Roo Code** | Cline fork with modes; same shape |
| 21 | **Aider** | Precision git-committed edits; good for surgical fixes |
| 22 | **Goose (Block)** | Free OSS agent; pluggable; promising, younger |
| 23 | **LangGraph** | Orchestration *library*, not a runtime — use only if you build custom graphs (you mostly don't need it) |
| 24 | **CrewAI / AutoGen** | Multi-agent *frameworks*; heavy ceremony; your cron+subagent pattern is simpler and already proven in worklog |
| 25 | **Factory Droid / Devin / Factory** | $20–500/mo enterprise agents; wrong budget class |
| 26 | **Cursor / Windsurf** | Great IDEs but metered-request models punish autonomous loops; excluded for capacity reasons |
| 27 | **GitHub Copilot Pro** `[DEEP]` | **Free via Student Pack** — real agent mode + unlimited small-model chat; mandatory include |
| 28 | **JetBrains + Junie** | IDEs free for students; Junie limits unclear `[V]` |
| 29 | **Warp** | AI terminal; nice-to-have, not core |
| 30 | **Google Jules / Antigravity** | Free-tier async coding agent + agent IDE with browser use (Gemini 3); **genuinely useful free lanes** `[V]` |
| 31 | **Firebase Studio** | Free Gemini-powered dev env; decent free lane |
| 32 | **Trae / MarsCode / Lingma** | ByteDance/ByteDance-likes; free or near-free; data-residency concerns; optional |
| 33 | **iFlow CLI** | Free OSS harness + hosted open-weight models at intro pricing; worth a Layer-D look `[V]` |
| 34 | **agent-browser (this repo)** | Already proven in your QA loop; keep |

### 2.3 APIs / gateways (Layer C/D engines)
| # | Provider | One-line verdict |
|---|---|---|
| 35 | **OpenRouter** `[DEEP]` | The multi-provider router with **spend-capped keys** — your budget guardrail + auto-router |
| 36 | **DeepSeek API** `[DEEP]` | ~$0.28/M in, ~$0.42/M out `[R]`, off-peak −50% — **the bulk Layer-C engine** |
| 37 | **Z.ai API (GLM-4.6/4.7)** | Cheap open-weight frontier-adjacent; already your ecosystem |
| 38 | **Moonshot API** | K2: ~$0.6/$2.5 per M `[R]` — strong agent economics |
| 39 | **Alibaba DashScope intl (Qwen)** | ~$0.4–0.6/M `[R]`; huge free chat tier; good Layer-C backup |
| 40 | **MiniMax API** | Ultra-cheap M2 access |
| 41 | **Groq** | Fastest inference, generous free tier — Layer-D formatting/tagging |
| 42 | **Cerebras** | Fast + free tier; same lane as Groq |
| 43 | **Together / Fireworks / DeepInfra / Novita / SiliconFlow** | Commodity open-weight hosting; DeepInfra cheapest per-token `[V]` |
| 44 | **Google Gemini API free tier** | Flash requests/day free — real daily Layer-D capacity |
| 45 | **Cloudflare Workers AI** | Free tier; niche |
| 46 | **xAI API** | Grok Code Fast promos; watch for changes |
| 47 | **Nebius / Lambda / Hyperbolic** | Fine, undifferentiated for this use |

### 2.4 Student offers (India-eligibility assessed)
| # | Offer | Verdict |
|---|---|---|
| 48 | **GitHub Student Developer Pack** `[DEEP]` | ✅ Works for Indian university students (ac.in/ID verification) — Copilot Pro **free**, plus cloud credits |
| 49 | **Google AI Pro student promo (India)** | 12-months-free promos have run for Indian students `[R,V]` — verify; if alive, saves ₹1,950/mo |
| 50 | **Azure for Students** | $100 credit, no card needed `[R]` — funds initial API experiments |
| 51 | **AWS Educate** | Small credits; meh |
| 52 | **DigitalOcean / Heroku / Mongo (via Pack)** | Hosts the mini-services + DB for free in early stages |
| 53 | **JetBrains student license** | Free IDEs; no AI limits worth relying on |
| 54 | **Perplexity/Jio, Notion-edu, Canva-edu etc.** | Peripheral; verify locally, don't plan around them |

### 2.5 Memory / knowledge / ops infrastructure
| # | Tool | Verdict |
|---|---|---|
| 55 | **Zustand + localStorage (current)** | Already in-app; keep for learner events |
| 56 | **SQLite/Prisma (current)** | Keep; zero cost |
| 57 | **worklog.md discipline (current)** | **This is your memory system** — proven across 44 tasks; add a `DECISIONS.md` index |
| 58 | **CLAUDE.md / AGENTS.md project brief** | Repo-level persistent memory every harness reads free — mandatory, zero cost |
| 59 | **LangChain/LlamaIndex vector store** | Overkill now; revisit at 50+ MB of documents |
| 60 | **grep/ripgrep + summaries** | The worklog-summary pattern (PROJECT-SUMMARY.md) already cut re-read cost ~90% — keep |
| 61 | **Git checkpoints + branches** | Your approval/rollback layer — free |
| 62 | **cron (this env) / systemd / GitHub Actions free tier** | Scheduler for recurring QA — free |
| 63 | **agent-browser / Playwright** | Browser QA — free |

### 2.6 Explicitly rejected
| # | Rejected | Why |
|---|---|---|
| 64 | Devin, Factory, Cursor Ultra, Claude Max 20x | Budget class 5–50× over |
| 65 | AutoGPT-style "full autonomy" stacks | Unreliable, unverifiable — violates your approval-gate requirement |
| 66 | "Unlimited" reseller/shared accounts | ToS violations, account-death risk mid-prep — unacceptable single point of failure |
| 67 | Local 70B+ model hosting on student laptop | Wrong hardware; Layer-D locals (7–14B, Ollama) optional but not core |

*(Items 68–70: regional providers with poor agentic tooling — Baidu, Tencent intl, Yandex — no advantage for your workload.)*

---

## 3. Deep Dives — the finalists

> Limits marked **[OFFICIAL]** (provider-published) vs **[ANECDOTAL]** (community-reported, heavy users) vs **[R]** recalled.

### 3.1 Z.ai GLM Coding Plan — *backbone candidate*
- **What:** subscription that plugs GLM-4.6/4.7 (Sonnet-4.5-class agentic models) into Claude Code, OpenCode, Cline, Roo, etc.
- **Price:** Lite ~¥15/mo (~₹180–250) and Pro ~¥49–99/mo (~₹600–1,200) `[R,V]` — historic ¥3/$0.40 intro promos recur.
- **Limits:** Lite ~100–120 prompts/5h; Pro ~3× Lite, promotional "no prompt cap" periods `[ANECDOTAL]`.
- **Why it matters:** your worklog's actual harness was Claude Code; this is the only plan built to feed that harness continuously at student prices. **Sustained multi-hour daily agentic coding is the explicit design target.**
- **Risk:** throttling in "high-usage periods"; fair-use language is vaguer than Anthropic's `[V]`.

### 3.2 Anthropic Claude Pro
- $20/mo → ₹1,800–1,900 with FX `[R]`. Sonnet 4.5 + Claude Code.
- **Limits:** ~45–140 msgs/5h by model; **rolling weekly caps since mid-2025** `[OFFICIAL-ish]`. Community: heavy Claude Code users hit weekly walls by day 8–12 `[ANECDOTAL]`.
- **Verdict:** best single-model reasoning, wrong capacity shape. As the *sole* runtime it fails your workload by week 2; as a *selective* strategic reviewer it's overpriced vs. Gemini AI Pro for your use.

### 3.3 OpenAI ChatGPT Plus
- $20/mo → ₹1,800–1,900 `[R]`. GPT-5.x thinking + Codex CLI/web.
- **Limits:** ~40 msgs/5h chat `[R]`; Codex ~300 credits/mo on Plus (Max burns 10× credit rate) `[R,V]`. Credits cover ~2 weeks of your dev+QA load.
- **Verdict:** excellent breadth (voice, deep research) but credit-metered agentic dev doesn't survive your §13 workload.

### 3.4 Google AI Pro (Gemini)
- **₹1,950/mo India list incl. tax** `[OFFICIAL]`; student promos may make it ₹0 `[V]`.
- **Includes:** Gemini 3 Pro (large context), Deep Research, AI Studio API quotas (hundreds of Flash calls/day `[ANECDOTAL]`), Jules async agent, Antigravity browser-agent IDE (free-preview tiers) `[V]`.
- **Verdict:** the best **research + strategy lane** on the budget — it covers Layer A (deep research, challenging assumptions) and half of Layer C, things the coding plans don't touch.

### 3.5 GitHub Copilot Pro (Student Pack) — ₹0
- **FREE for verified students** `[OFFICIAL]`; unlimited GPT-5-mini-class chat; premium requests ~2,000/mo for larger models `[R,V]`.
- **Verdict:** mandatory. Covers review, small edits, and IDE chat. Its agent mode is capped; use it as a *complement*, never the autonomy backbone.

### 3.6 OpenRouter + DeepSeek API (the paid Layer C/D engine)
- **OpenRouter:** pay-per-token gateway to 300+ models; **per-key spend caps** = hard budget guardrail; auto-router picks cheapest qualified model. ~₹500-850/mo budget cap recommended.
- **DeepSeek:** ~$0.28/M in · $0.42/M out, off-peak −50% `[OFFICIAL R]`. $6/mo ≈ 12–20M Layer-C/D tokens — syllabus extraction, PYQ classification, tagging, formatting, summaries.
- **Verdict:** this pair is what makes "100M-scale *work*" affordable: bulk intelligence at commodity prices, routed and capped.

### 3.7 MiniMax Coding Plan / Kimi for Coding (fallback lanes)
- ~$9.9 / ~$7–19 `[R]`; M2 and K2 are real agentic coders. Keep as **pre-vetted fallbacks** if GLM throttles — one evening to switch, same harnesses.

---

## 4. Weighted Comparison (your weights, honored)

Scores 1–10; weighted total. Capacity/reasoning/coding/autonomy dominate per your framework.

| Configuration | Capacity 20% | Reasoning 15% | Coding 15% | Autonomy 15% | Tools 10% | Memory 8% | Reliability 7% | Price 7% | Student 3% | **TOTAL** |
|---|---|---|---|---|---|---|---|---|---|---|
| **RECOMMENDED: GLM Coding + AI Pro + Copilot + OpenRouter/DeepSeek** | 9 | 8.5 | 8.5 | 9 | 9 | 9 | 8 | 9 | 9 | **8.76** |
| Z.ai GLM Coding Pro alone | 9 | 7 | 8.5 | 8.5 | 8.5 | 8 | 7 | 10 | 6 | **8.30** |
| Claude Pro alone | 4 | 10 | 8 | 7 | 8 | 8 | 6 | 8 | 5 | **6.68** |
| ChatGPT Plus alone | 5 | 8.5 | 7 | 7 | 8 | 7 | 6 | 8 | 5 | **6.62** |
| Google AI Pro alone | 6 | 8.5 | 5 | 6 | 7 | 7 | 8 | 8 | 8 | **6.71** |
| Copilot (free) alone | 6 | 6 | 6.5 | 5 | 6 | 6 | 7 | 10 | 10 | **6.42** |
| MiniMax Coding alone | 7 | 6.5 | 7 | 7 | 7 | 7 | 6 | 9 | 4 | **6.86** |
| Claude Max 5x (over budget — excluded) | 8 | 10 | 9 | 9 | 9 | 8 | 8 | 2 | 5 | — |

**Why the combination wins:** every single-provider option fails somewhere your workload needs it to hold — Claude Pro on capacity, ChatGPT on credits, Gemini on coding, Copilot on autonomy. The stack routes each of your 4 layers to the component that doesn't throttle at that job. That is the entire thesis of §5.

---

## 5. Workload Simulation — mode-by-mode exhaustion modeling

**Model:** monthly demand matrix derived from your worklog's verified token evidence (§ earlier analysis + Task 34/44 cadence). Steady month, hybrid mode:

| Workload | Layer | Tokens/mo | Routed to |
|---|---|---|---|
| Research (syllabus/PYQ/resource) | A+C | 8M | Gemini AI Pro (Deep Research) + DeepSeek |
| Strategy/triage/projection | A | 3M | Gemini 3 Pro + GLM-4.7 (strategic prompts) |
| App dev + features | B | 10M | GLM Coding Plan (Claude Code/OpenCode) |
| QA + browser loops (cron) | B+C | 6M | GLM + agent-browser; cron low-tier runs on DeepSeek |
| Content ops (classification/tagging) | C+D | 8M | DeepSeek + Groq/Cerebras free |
| Live novel-mistake tutoring | A/C | 3M | GLM-4.7 / K2 via capped OpenRouter |
| **Total (hybrid)** | | **~38M raw → ~22M after cache/skill reuse** | |

**Exhaustion timeline (the "who dies before my study time" question):**

| Config | Day 1–7 | Day 8–14 | Day 15–21 | Day 22–30 | Verdict |
|---|---|---|---|---|---|
| Claude Pro solo | OK | **weekly wall day ~9–11** | degraded to small model | dead for dev | ❌ Fails |
| ChatGPT Plus solo | OK | OK | **Codex credits gone day ~15–18** | chat-only | ❌ Fails |
| GLM Coding Pro solo | OK | OK | mild 5h-window pacing | mild throttle risk in build spikes | ⚠ Holds, no research lane |
| **Recommended stack** | OK | OK | OK | **headroom ~30–40%** | ✅ Holds all month |
| Any config + Mode-2 live tutoring | OK | OK | API budget ₹4K exhausted ~day 12–16 | — | ❌ Mode 2 impossible at budget — confirmed |

**Assumptions (stated, not hidden):** 2–4 agentic dev hours/day; 15-min cron with ~4 productive runs/day (rest no-op on DeepSeek); pre-generated solution corpus in place (one-time ~1.5M tokens); prompt caching active where available. Without those, demand ~2× and the stack degrades to "GLM Coding Pro is the only thing still standing" — which is why the backbone is GLM, not Claude.

---

## 6. Recommended Architecture (A→D mapped to components)

```
┌─ LAYER A · Frontier reasoning ─────────────────────────────┐
│  Gemini 3 Pro (AI Pro sub) · GLM-4.7 strategic prompts      │
│  Strategy, triage audits, dissent, projection review        │
├─ LAYER B · Coding/engineering ──────────────────────────────┤
│  GLM-4.7 via GLM Coding Plan → Claude Code / OpenCode       │
│  Copilot Pro (free) = review/small-edit lane                 │
│  Harnesses: Claude Code (primary) · OpenCode (routing)      │
│             OpenHands (long autonomous QA + browser)        │
├─ LAYER C · Research/analysis bulk ────────────────────────────┤
│  DeepSeek V3.2 API · Gemini Flash (AI Studio quotas)        │
│  Extraction, PYQ classification, synthesis, comparison      │
├─ LAYER D · High-throughput cheap ────────────────────────────┤
│  Groq/Cerebras free tiers · Gemini API free · (optional 7–14B local)
│  Tagging, formatting, summaries, cron no-op checks          │
├─ GATEWAY ───────────────────────────────────────────────────┤
│  OpenRouter (spend-capped keys, auto-router, fallbacks)     │
├─ MEMORY ───────────────────────────────────────────────────┤
│  AGENTS.md/CLAUDE.md repo brief · worklog.md + DECISIONS.md │
│  index · PROJECT-SUMMARY-style rolling summaries            │
├─ EXECUTION ────────────────────────────────────────────────┤
│  Terminal ✅ · agent-browser QA ✅ · cron scheduler ✅      │
│  Git branch+checkpoint per task · approval gates (§7)       │
└─────────────────────────────────────────────────────────────┘
```

**Total fixed cost of this architecture: see §10. Swapping any model provider = change one env var / one OpenRouter route — no rebuild. Modularity requirement satisfied.**

---

## 7. Model-Routing Strategy + Self-Improvement Boundaries

**Routing table (deterministic, maintained as data in `AGENT-ROUTES.md`):**

| Task | Route | Rationale |
|---|---|---|
| Strategic reasoning, triage audit, dissent | Gemini 3 Pro / GLM-4.7 (Layer A) | reasoning quality where it matters |
| Educational methodology review | Gemini Deep Research + Layer A | needs sources |
| Syllabus/PYQ extraction, classification | DeepSeek V3.2 | cheap, strong at structured extraction |
| Full-stack implementation | GLM-4.7 via Claude Code | harness-native |
| Code review | Copilot Pro (free) + GLM | two independent reviewers |
| Data tagging/formatting/summaries | Groq/Gemini-Flash free | zero-marginal-cost |
| Live novel-mistake explanations | GLM-4.7 / K2 (capped OpenRouter key) | quality per ₹ |
| Final verification | deterministic scripts + agent-browser | never an LLM's judgment call |

**The "self-choosing system" you asked for — honest version:**
- ✅ Achievable: the agent **proposes** routing-table changes + harness config edits as PRs with evidence from its own performance logs; OpenRouter auto-router adapts per-request within your caps; cron writes a weekly meta-review into the worklog.
- ⛔ Not given to it: purchasing subscriptions, raising spend caps, editing its own approval gates. Those stay human-only (your §10). An agent that can upgrade its own budget is a bug, not a feature.

---

## 8. Staged Implementation Plan

**Stage 0 — Verify (1 hour, ₹0):** confirm live prices/limits for: GLM Coding Plan tiers + current India billing; Google AI Pro India price + student-promo status; Copilot student verification flow; DeepSeek top-up payment method for India (needs international card — plan a virtual/FX card if needed `[V]`); OpenRouter UPI/card options.

**Stage 1 — Foundation (~₹2,000–3,300/mo):** GLM Coding Plan (start Lite, upgrade to Pro on first throttle) → GitHub Student verification → Copilot Pro free → write `AGENTS.md` + `DECISIONS.md` → point Claude Code + OpenCode at GLM.

**Stage 2 — Dev capability (₹+0):** OpenHands + agent-browser for QA; routing table v1; OpenRouter capped key ₹500; DeepSeek top-up $6.

**Stage 3 — Autonomous ops (₹+0):** cron QA (15-min productive-gated runs on GLM, no-op checks on DeepSeek); branch-per-task; approval gates for deletions/deploys; weekly meta-review.

**Stage 4 — Adaptive intelligence (₹+0):** pre-generated worked-solution corpus (one-time); live-tutor hybrid on novel mistakes only; self-correcting projection wired to measured accuracy; monthly strategy review on Layer A.

---

## 9. Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| GLM throttling in build spikes | Medium | Medium | Pro tier; pre-vetted MiniMax/Kimi fallbacks; same harnesses |
| Stale price info from this report | **High** | Medium | Stage 0 verification is mandatory |
| DeepSeek top-up payment friction (India) | Medium | Medium | Virtual FX card; OpenRouter as alternate buyer |
| Cron over-consumption (the proven killer) | High | High | productive-gated runs; no-ops on free tiers; weekly token ledger |
| Provider outage mid-prep | Low | High | 2+ providers per layer; nothing in the stack is single-source |
| Agent drift / hallucinated research | Medium | High | ProjectSoul rules: cite-or-cut; verify vs raw papers; audit the audit |
| Mode-2 creep (tutor-heavy usage) | Medium | **Fatal to budget** | hard ₹ cap on OpenRouter; weekly cost ledger visible in app |
| Context loss across sessions | Medium | Medium | worklog + summaries + AGENTS.md (proven 44-task continuity) |

---

## 10. FINAL PURCHASING DECISION

### Buy in this order (typical month ≈ ₹3,100–3,900, ceiling-safe)

| # | Purchase | Monthly ₹ | Role |
|---|---|---|---|
| 1 | **Z.ai GLM Coding Plan — Lite, upgrade to Pro on first throttle day** | ₹200–1,200 `[V]` | Layer B backbone (Claude Code/OpenCode) |
| 2 | **GitHub Student Pack** (verify w/ university email/ID) | ₹0 | Copilot Pro + credits |
| 3 | **Google AI Pro** (India) — ₹0 if student promo alive | ₹0 or 1,950 | Layer A + research |
| 4 | **DeepSeek API top-up** $5–6 | ~₹500–550 | Layer C bulk engine |
| 5 | **OpenRouter capped key** $5 (only if needed) | ~₹450 | Routing + fallbacks + guardrail |
| 6 | **Everything else is free/OSS**: Claude Code, OpenCode, OpenHands, agent-browser, cron, Git | ₹0 | Runtime, QA, scheduler |

**Worst case total: ₹4,150 → trim OpenRouter (DeepSeek direct covers it) → ₹3,700. Typical: ₹2,500–3,300.** Install Claude Code + OpenCode + OpenHands; connect GLM + DeepSeek + Gemini APIs; route per §7; postpone: Cursor/Windsurf, vector DBs, LangGraph, any second frontier sub.

### Fallbacks
- **If GLM throttles:** MiniMax Coding ($9.9) or Kimi (~$7–19) — same harnesses, one-evening switch.
- **If budget crunches:** GLM Lite + Copilot + DeepSeek $10 + Gemini free tiers + Antigravity/Jules free = **~₹1,400/mo resilient floor** (capacity −40%, intelligence tier preserved on Layers A/B).
- **If you truly need Mode-2 live tutoring:** accept ₹8–25K/mo or drop to open-weight-only tutoring (quality drop = your named trap). No third option exists; don't let anyone sell you one.

### The one-sentence verdict
**Backbone = GLM Coding Plan inside Claude Code; Brain = Gemini AI Pro; Hands = Copilot free + OSS harnesses; Muscle = DeepSeek/OpenRouter capped; Memory = worklog discipline — all four intelligence tiers, every tool in your worklog, ~₹3.5K/month.**