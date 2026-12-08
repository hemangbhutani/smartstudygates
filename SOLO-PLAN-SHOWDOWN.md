# SOLO PLAN SHOWDOWN
## Gemini AI Pro (₹1,500/3-mo sale) vs SuperGrok vs GLM Coding Plan Max (₹3–4K/mo)
*Companion file to `AI-STACK-RESEARCH-REPORT.md` · Budget ₹3,500–4,000 · India · GATE ES 2027*

---

## 0. Honesty preamble (same rules as the main report)

No live web access in this sandbox. Every price/limit is marked **[R]** recalled (Q3–Q4 2025 era), **[U]** user-supplied, or **[V]** must-verify-before-paying. Simulations are deterministic modeling built from the worklog's token evidence — not literal test runs, and I won't pretend otherwise. User-supplied facts treated as ground truth: **Gemini AI Pro sale = ₹1,500 for 3 months; GLM premium (Max tier) = ₹3–4K/month.**

**The question being answered:** if you buy exactly ONE subscription to power the whole ProjectSoul system + GATE prep, which one?

---

## 1. The three plans, stripped

| | **Google Gemini AI Pro** | **xAI SuperGrok** | **Z.ai GLM Coding Plan Max** |
|---|---|---|---|
| **Type** | Consumer ecosystem subscription | Consumer chat subscription | Developer agent-runtime subscription |
| **Price** | **₹500/mo effective on sale [U]** (₹1,500/3 mo); renews ₹1,950/mo [R] | ~$30/mo ≈ ₹2,500–2,900 [R,V]; India billing + promos unverified | **₹3–4K/mo [U]** (≈$30 + FX/GST) |
| **Model** | Gemini 3 Pro + Flash | Grok 4.1 (+ Think/Big Brain) | GLM-4.7-class, server-side upgrades included |
| **What you get** | Gemini app (high limits), Deep Research ~20/day [R], **NotebookLM Plus**, Jules ~100 tasks/day [R], Antigravity IDE ~140 interactions/day [R], Gemini CLI higher limits, 2 TB storage, Workspace AI, Veo/Whisk/Flow | Grok app (higher limits), DeepSearch/DeeperSearch, browser Agents, Think mode, voice, Imagine, X real-time, Projects/memory | GLM in **Claude Code, OpenCode, Cline, Roo, Kilo, crush** + z.ai Coding Agent; **~2,400 prompts/5h** [R] |
| **API included?** | ❌ No (subscription surfaces only) | ❌ No | ❌ No (plan ≠ API key — separate product) |
| **Quota mechanics** | Per-surface daily caps, reset daily, opaque fair-use | Rolling-hour throttles, unpublished numbers | Prompts per rolling 5h window, published-ish |
| **Coding harness** | Antigravity + Jules + Gemini CLI (capped) | **None** | **Native — the entire worklog harness** |

### 1.1 Gemini AI Pro — the ecosystem
The only plan that bundles a **study stack**, not just a chatbot: NotebookLM Plus (upload your standard textbooks + PYQ PDFs → grounded Q&A, study guides, audio overviews — the single most GATE-relevant AI product on the market), Deep Research for syllabus/strategy reports, 1M-token context Gemini 3 Pro, async coding (Jules), agentic IDE (Antigravity), and a CLI lane for automation. Every coding surface has its own **daily cap** — this is the plan's ceiling and its trap.

### 1.2 SuperGrok — the chat brain
Grok 4.1 is genuinely frontier-grade at reasoning and best-in-class at real-time/X-sourced research. But architecturally it is **one chat app**: no API in the sub, no Claude Code/OpenCode compatibility, no document-study ecosystem, no automation lane, unpublished limits. Its superpower — X real-time data — is near-worthless for GATE ES (static syllabus, standard books, PYQs).

### 1.3 GLM Coding Plan Max — the agent runtime
The only plan that natively runs what the worklog actually used: Claude Code-style multi-hour agentic loops, tool calls, agent-browser QA, cron automation. Max tier = ~2,400 prompts/5h — enormous. But it is a *developer product*: no research UI, no study suite, no notebook/document ecosystem. Solo, your study and research lanes fall back to free tiers.

---

## 2. Architectural truth — this comparison is not symmetric

You are comparing **three different product species**:

- **Gemini AI Pro** = 8+ capped surfaces. Dies *horizontally* (per-surface daily cliffs), never dies *permanently* (daily refresh).
- **SuperGrok** = 1 surface. No lane for the system's backbone at all — this is a **structural** failure, not a quota failure.
- **GLM Max** = 1 uncapped-ish runtime. Dies only if you exceed 2,400 prompts inside a single 5h window (at your workload: almost never).

The workload it must serve (from the main report §5): **Hybrid mode ~20–35M tokens/month** — backbone dev + cron QA ~40%, research/content ~20%, study/tutor ~30%, cheap throughput ~10%. Three operating modes simulated: **Maintenance (~450K/day), Hybrid (~700–930K/day), Build (~1.5–2.5M/day)**.

---

## 3. Lane-by-lane fit

| Lane (weight in your life) | Gemini AI Pro | SuperGrok | GLM Max |
|---|---|---|---|
| **Backbone: agentic dev** (Claude-Code loops) | **7/10** — Antigravity + Jules + CLI work, but daily caps bite on build days; async Jules softens the wall | **1.5/10** — no harness exists; the 15-min cron dev loop cannot run at all | **9.5/10** — this IS the product; native, unclipped |
| **Research: syllabus/PYQ/strategy** | **9.5/10** — Deep Research + NotebookLM grounding on your own PDFs + 1M ctx | **8/10** — DeeperSearch is excellent, no document-grounding ecosystem | **6/10** — z.ai chat has search/Deep Research module [R,V]; no notebook ecosystem |
| **Study: tutor, novel-mistake explanations** | **9/10** — Gemini 3 Pro + NotebookLM study guides + voice; strongest study product set | **6.5/10** — good tutor, chat-only | **5.5/10** — capable model, zero study tooling |
| **Automation: cron, no-op checks** | **6.5/10** — Gemini CLI can run scheduled QA, but cron and interactive dev **contend for the same daily quota** | **1/10** — nothing scriptable | **9/10** — cron is a trivial load; quota is transparent |
| **Bulk/cheap throughput** (tagging, formatting) | **7.5/10** — Flash quotas + NotebookLM do a lot of free work | **4/10** | **7/10** — quota headroom huge, but using a coding plan for tagging is wasteful |

---

## 4. Model quality, honestly (knowledge-cutoff flagged, verify with your own tasks)

| Task | Best → Worst | Notes |
|---|---|---|
| Concept explanation (Env Sci, Chem, Micro) | Gemini 3 Pro ≈ Grok 4.1 ≥ GLM-4.7 | All three frontier-grade; differences are far smaller than the *tooling* differences |
| Agentic coding (the app itself) | **GLM-4.7 in Claude Code >> Gemini (Antigravity/Jules) >> Grok (none)** | GLM's whole plan exists for this; Antigravity is newer, less proven for long autonomous loops |
| Long-document reasoning (textbook/PYQ corpora) | **Gemini (1M ctx + NotebookLM)** >> Grok > GLM | Grounding on *your* books is a Gemini-only feature |
| Math/problem solving | Gemini 3 Pro ≈ Grok 4.1 ≈ GLM-4.7 | Verify on 10 real GATE questions each |
| Diagram/image understanding | Gemini 3 Pro ≥ Grok > GLM (vision via 4.6V [V]) | Matters for environmental diagrams |
| Real-time info | **Grok (X)** > Gemini > GLM | Almost irrelevant for GATE ES — the syllabus is static |

---

## 5. Quota mechanics — how each plan dies

| | **What breaks first** | **When** | **Recovery** |
|---|---|---|---|
| **Gemini AI Pro** | Antigravity daily interactions (~140/day [R]) on a build afternoon; Deep Research ~20/day cap during PYQ research binges; CLI quota contention between cron and your own dev session | Build-mode day 1, mid-afternoon; Hybrid ~2 days/week | Overnight (daily reset) — work queues into async Jules |
| **SuperGrok** | Hour-window throttles on Think/DeeperSearch (numbers unpublished); **backbone: immediately, structurally** | Lane A: minute 1 | Hours; Lane A never recovers — it never worked |
| **GLM Max** | 2,400th prompt inside one rolling 5h window | Only on >5h continuous full-tilt multi-agent sprints — rare at your utilization (~10–25%) | 5h window rolls; effectively never blocks you |

---

## 6. Exhaustion simulation — 3 modes × 3 plans

**Assumptions (stated, from worklog-measured averages):** agent turn ≈ 6–10K tok; Deep Research report ≈ 40–80K; study-chat hour ≈ 60–120K; cron productive run ≈ 30–60K, no-op ≈ 2–5K. Request-caps → token conversions are estimates, flagged as such.

| Mode | Gemini AI Pro (sale) | SuperGrok | GLM Max |
|---|---|---|---|
| **Maintenance** (~450K/day, app stable, throttled cron) | ✅ Holds. Cap utilization ~50–70%. Best value on the board: **₹23 per M tokens** | ⚠️ Chat/research fine, but backbone dead → manual coding only | ✅ Holds at <10% utilization — you are paying ₹3.5K for a ₹350 job |
| **Hybrid** (~700–930K/day, your stated daily plan) | ⚠️ Holds most days; build-heavy days hit the Antigravity/Jules afternoon cliff ~2 days/week; big jobs go async-overnight | ⚠️ Research/study OK-ish under opaque throttles; backbone dead | ✅ Holds with 60–75% headroom |
| **Build** (~1.5–2.5M/day, feature-sprint days) | ❌ Same-day walls on every coding surface; degrades to Jules queue + next-day continuation | ❌ Dead (Lane A never existed) | ✅ Holds — the only plan that doesn't flinch |
| **Deliverable ceiling (sustained)** | ~15–25M/mo practical (per-surface cliffs) | ~3–8M/mo effective for THIS system (Lane A = 0) | 60M+/mo theoretical; your 20–35M is a rounding error |
| **30-day verdict** | ⚠️ Survives with daily cliffs; never dies permanently | ❌ Fails as the system-runner — by architecture, not quota | ✅ Survives everything you can throw at it |

---

## 7. Money math — the sale trap

| Plan | 3 mo | 6 mo | 12 mo | Effective ₹/M (hybrid 22M/mo) |
|---|---|---|---|---|
| **Gemini AI Pro (sale → renewal)** | **₹1,500** | ₹7,350 (₹1,500 + 3×₹1,950 [R]) | ₹19,050 (avg ₹1,588/mo) | **₹23/M during sale → ₹89/M after** |
| **SuperGrok** [R,V] | ~₹7,800 | ~₹15,600 | ~₹31,200 | ~₹650/M *usable to this system* (Lane A = 0) |
| **GLM Max** [U] | ₹9–12K | ₹18–24K | ₹36–48K | ₹159/M at your usage → ₹58/M only if maxed |
| *GLM Pro (the correct GLM tier)* [R] | ~₹3,600 | ~₹7,200 | ~₹14,400 | **~₹55/M — 600 prompts/5h still ≥ 3× your Hybrid utilization** |

**Two plot twists the table exposes:**

1. **GLM Max is the wrong GLM tier for you.** Your Hybrid utilization needs ~150–400 agent prompts/day; Pro's ~600/5h already covers that with headroom. Max's 2,400/5h is 5–10× overkill — **₹2,000+/month buying nothing**. Max is for people running parallel multi-agent sprints all day, every day.
2. **The API beats the subscription in elastic months.** GLM API pay-go ≈ $0.60/M in · $2.20/M out [R,V] → a 22M hybrid month ≈ **₹1,800–1,900**, and a maintenance month ≈ ₹800–1,000. Max only wins at sustained full utilization. (DeepSeek remains the bulk champion: 22M ≈ ₹600 [R].) Subscriptions are a *simplicity* purchase, not a *savings* purchase at your volume.

**The renewal trap:** the Gemini sale price is a 3-month honeymoon. At day ~75 you must cancel-or-renew at ₹1,950/mo — at which point its value edge over GLM Pro evaporates. Calendar this. Also verify the **Google AI Pro student promo (12-months-free has run for Indian students [R,V])** before paying anything — if alive, this entire section is moot.

---

## 8. Risk register (short)

| Plan | Top risks |
|---|---|
| **Gemini AI Pro** | Sale auto-renews at 3.9× price; per-surface caps can be silently tightened; fair-use is opaque; no API means automation lives or dies with CLI quota |
| **SuperGrok** | Unpublished limits; fastest product-churn in the industry (pricing/features flip under Musk-era cadence); no harness = backbone permanently manual |
| **GLM Coding Plan** | 5h-window throttling in "high-usage periods" [V]; no consumer research/study suite solo; ₹ vs $ billing + GST drift [V]; plan terms have changed before |

---

## 9. VERDICT

### The decisive question (everything else is noise): *who runs the dev backbone?*

Your cron dev/QA loop currently runs inside this Z.ai environment — which you are **not** paying for out of the ₹3,500. That fact decides the whole comparison:

| Situation | Buy | Why |
|---|---|---|
| **Backbone stays in this environment (current reality), app entering study season** | **Gemini AI Pro sale — buy today. ₹500/mo.** | The backbone is already free to you; what's missing is exactly what Gemini sells: NotebookLM on your textbooks/PYQs, Deep Research, best study ecosystem, plus capped-but-real Jules/Antigravity/CLI for side coding. Sale price = **₹23/M tokens** — nothing on Earth competes |
| **You will self-fund the backbone on your own machines AND heavy build continues** | **GLM Coding Plan — Pro tier, not Max** (~₹1,200 [R], not ₹3–4K) | Only native Claude-Code-class runtime; Pro's 600/5h covers Hybrid with 3× headroom; Max burns ₹2K+/mo on quota you'll never touch |
| **Self-fund backbone AND build tapering** | Gemini sale (₹500) + GLM Lite (~₹250 [R]) or a ₹500 capped DeepSeek key | ≈ ₹750–1,000/mo covers every lane — still under half budget |
| **Any situation** | ~~SuperGrok solo~~ — **eliminated** | Best raw chat brain of the three, arguably; but no harness, no API, no study ecosystem, opaque limits, and its one superpower (X real-time) is worthless for a static-syllabus exam. It's a *second brain*, not a *platform* |

### Ranked

1. **🥇 Gemini AI Pro at ₹500/mo sale — the solo winner for you specifically.** Weighted score ≈ 7.9/10 (vs GLM Max ≈ 7.8, SuperGrok ≈ 4.1) — the scores are within noise of each other, which is exactly why the backbone question above, not the score, decides it. Conditions: (a) accept throttled/async coding on build days, (b) set the day-75 cancel-or-renew alarm, (c) check the student promo first.
2. **🥈 GLM Coding Plan — the system winner, wrong tier.** If you ever self-run the backbone, this is mandatory — but **Pro, not Max**. Max is paying for a racetrack when you own a bicycle.
3. **🥉 SuperGrok — not as a solo plan, not at any price.** Fine future secondary addition for ~₹1-2K if research demands ever exceed Gemini's 20 Deep Research/day — that's the only scenario where it enters at all.

### The one-line truth

**You asked "which solo plan," but the answer is "Gemini sale now, GLM Pro if/when you self-run the system" — because the sale price of one is 1/7th the price of the other, and the expensive one's extra capacity is 5–10× more than your workload will ever use.**

---

## Appendix A — Expanded longlist (the "more platforms" you asked for)

### A.1 Study-focused AI platforms — none can be the backbone; most aren't even worth money for you

| Platform | Verdict |
|---|---|
| **NotebookLM** (Google) | The only study AI that compounds for GATE: grounds on *your* books/PYQs. Free tier generous; Plus comes bundled with AI Pro. Already counted above |
| **Khanmigo** (Khan Academy) | ~$4/mo [V]; school-curriculum tutor, no GATE-ES content, no agentic lane. Skip |
| **Quizlet Plus / Q-Chat** | Memorization consumer app; your app already generates spaced flashcards from real mastery data. Skip |
| **Gauth / Photomath / Socratic** | Photo-math solvers; step quality below your pre-generated worked-solution corpus. Skip |
| **Wolfram Alpha Pro** | ~₹300-500/mo [V]; genuinely good for the Maths section's calculus/algebra verification — optional, niche |
| **Anki** (free, no AI) | Not AI, but the spaced-repetition gold standard — your app exports to it for free. Use, don't pay |
| **Notion AI / Mem / Rewind** | Note-taking AI; your memory system is worklog.md + app DB. Skip |
| **GATE ed-tech (Unacademy, BYJU'S, MADE Easy)** | Human-course bundles (₹20–80K), not AI platforms — different budget class, not competitors to a ₹3.5K AI stack |

### A.2 Open-source lane — the license is free, the *tokens* never are

| Option | Verdict |
|---|---|
| **Nous Hermes 4** (405B/70B open weights) | Excellent open reasoning models, free weights — but you pay inference: local needs 24GB+ VRAM (your laptop: no), hosted ≈ $3–5/M out [R]. Occasional-use lane via OpenRouter at most, never the backbone. Nous Portal $9.99 [R,V] is niche |
| **Ollama + Qwen3 / GLM-4.6 / Llama 3.3 (local)** | ₹0 license; quality/latency tax on student hardware; fine for offline 7–14B helpers, wrong tool for 20–35M/mo agentic load |
| **Qwen3-Coder / Devstral (open coding weights)** | Real agentic coders via API at commodity prices — these are what DeepSeek/GLM-class APIs serve you anyway. You get OSS *economics* without OSS *hardware* |
| **GLM open weights** | Same models the Coding Plan serves, downloadable — running them locally is free only if your GPU exists; renting A100-class to match demand ≈ ₹8–15K/mo → busts budget 2–4× |
| **Open harnesses (OpenCode, Cline, OpenHands, Aider)** | Free, harness-side only — BYO model. Already in the main report's architecture |

**A.2 conclusion:** "open source" at your volume means **open-weight APIs** (DeepSeek, GLM, Qwen: ₹600–1,900/mo for 22M), not self-hosting. Hermes specifically: a fine brain, wrong economics — it loses to GLM/DeepSeek on cost-per-agent-token by 5–10× unless you already own the GPU.

### A.3 Where the OSS-via-API stack lands in this showdown

| Config | ₹/mo | Covers |
|---|---|---|
| DeepSeek + GLM-4.6 API + free tiers (no subscription at all) | ~₹1,100–1,900 | Backbone ✅, bulk ✅, research ⚠️ (free Gemini), study ⚠️ (free tiers) |
| **That + Gemini AI Pro sale** | **~₹1,600–2,400** | **Every lane, all modes — still under the ₹3,500 preferred budget** |

Which is the main report's answer wearing this comparison's clothes: **the stack beats every solo plan; among solos, the sale-priced Gemini wins your actual situation; GLM Pro is the correct escape hatch the day you self-fund the backbone; SuperGrok and GLM Max are both the wrong way to spend ₹2.5–4K.**

---

## Appendix B — 10-minute verification checklist (do before paying anything)

1. ☐ Gemini sale **auto-renew terms**: does ₹1,500/3mo renew at ₹1,950/mo? Cancel-date = ?
2. ☐ **Google AI Pro student promo** (India, 12-mo free) — alive? (google.com/students, ai.google)
3. ☐ Current **Antigravity / Jules / Gemini CLI** daily limits for AI Pro (they change monthly — check the help pages, not blogs)
4. ☐ **GLM Coding Plan** live India price for **Pro and Max** tiers + current prompts/5h quotas (z.ai/pricing) — confirm Pro ≥ 600/5h before choosing it over Max
5. ☐ **SuperGrok** India price + any published limits (x.ai) — only if you still want the second-brain lane
6. ☐ **NotebookLM Plus** current daily limits (notebooklm.google)
7. ☐ **GLM API + DeepSeek** current per-token prices — recompute §7's plot-twist-2 at live prices (payment: virtual FX card for DeepSeek)
8. ☐ One real test each, 30 min total: give Gemini 3 Pro and GLM-4.7 the same 10 GATE PYQs; give Grok the same — buy on *your* evidence, not benchmarks
