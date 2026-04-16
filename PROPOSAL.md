# OpenClaw Website — Design Proposal

## Overview

A single-page marketing site built on the existing Next.js 16 stack.  
Dark theme, glass-morphism cards, purple/cyan gradient palette — consistent with the current design system.

---

## Page Structure

### 1. Hero Section

**Goal:** Instantly communicate what OpenClaw is and why it matters.

**Layout:** Full-viewport (`100vh`), centered, dark background with radial purple glow.

**Content:**
- **Eyebrow tag:** `AI-Powered Local Development`
- **Headline:** `Your AI Agent. Your Machine. Your Rules.`
- **Sub-headline:** OpenClaw turns your Mac Mini or cloud server into a fully autonomous AI coding agent — without sending your code to anyone else's cloud.
- **CTAs:** `Get Started →` (primary) · `See How It Works` (secondary, scrolls down)
- **Visual:** Animated terminal window showing OpenClaw booting up, with a soft floating animation

---

### 2. Features Section

**Goal:** Explain what makes OpenClaw valuable in three punchy cards.

**Layout:** 3-column grid (collapses to 1 on mobile), glass cards, icon per feature.

| Feature | Icon | Description |
|---|---|---|
| **Self-Hosted AI** | `🖥` | Runs entirely on your own hardware or private cloud. Your code never leaves your machine. |
| **Model-Agnostic** | `🧠` | Subscribe to any AI model — Claude, GPT, Gemini, or local models via Ollama. Swap anytime. |
| **Always Available** | `⚡` | Mac Mini runs 24/7. No rate limits, no downtime, no per-seat pricing surprises. |
| **Autonomous Agent** | `🤖` | OpenClaw doesn't just answer questions — it reads, writes, runs, and iterates on your codebase. |
| **Secure by Default** | `🔒` | All execution happens locally. No data leaves unless you explicitly allow it. |
| **Zero Lock-in** | `🔓` | Open architecture. Change your hardware, your model, or your workflow at any time. |

*(Render as 2×3 or 3×2 grid depending on final card sizing)*

---

### 3. How It Works Section

**Goal:** Demystify setup in 3 clear steps.

**Layout:** Horizontal step-by-step timeline on desktop, vertical on mobile. Each step has a large number, a short title, a description, and a small illustration or icon.

#### Step 1 — Get Your Hardware
> Buy a **Mac Mini** (or provision a cloud VPS).  
> OpenClaw is optimised for Apple Silicon but works on any Linux/macOS host.  
> Recommended: Mac Mini M4, 16 GB RAM, 512 GB SSD.

#### Step 2 — Install OpenClaw
> One command installs the OpenClaw daemon, web UI, and agent runtime.  
> ```bash
> curl -fsSL https://openclaw.dev/install | sh
> ```
> Follow the setup wizard to configure your workspace and connect to your repo.

#### Step 3 — Subscribe to an AI Model
> Choose your AI backbone:  
> - **Cloud:** Claude API, OpenAI, Gemini  
> - **Local:** Ollama (Llama 3, Mistral, etc.) — fully offline, no API key needed  
> Add your API key (or point to your local Ollama endpoint) and OpenClaw is live.

---

### 4. Risks Section

**Goal:** Build trust by being honest about trade-offs. Clients respect transparency.

**Layout:** Two-column layout — left column lists the risks, right column shows mitigations. Alternatively an accordion/FAQ style for a cleaner look.

| Risk | Mitigation |
|---|---|
| **Hardware dependency** | If your Mac Mini dies, the agent goes offline. Mitigate with cloud fallback or a second machine. |
| **AI model costs** | Cloud AI APIs charge per token. Heavy usage can add up. Budget with usage caps in your model dashboard, or switch to a local model. |
| **Security surface** | A self-hosted agent with repo access is a high-value target. Mitigate with network isolation, SSH keys, and keeping OpenClaw behind a VPN. |
| **Model reliability** | AI models can hallucinate or introduce bugs. Always review agent-generated PRs before merging. |
| **Maintenance overhead** | You own the server — OS updates, disk space, and uptime are your responsibility. Consider a managed cloud host to reduce this. |
| **Initial setup complexity** | First-time setup requires some technical knowledge. OpenClaw provides guided documentation and a community Discord for support. |

---

## Visual Design System

| Token | Value |
|---|---|
| Background | `#050505` |
| Primary accent | `#8b5cf6` (purple) |
| Secondary accent | `#06b6d4` (cyan) |
| Danger/risk accent | `#f43f5e` (rose) |
| Glass card | `rgba(255,255,255,0.03)` + `blur(12px)` |
| Font | Outfit (300 / 600 / 800) |

**Animation approach:**
- Fade-in on scroll for each section (Intersection Observer)
- Step numbers count-up animation when the "How It Works" section enters view
- Terminal window in hero: typewriter effect

---

## File Plan

```
src/
  app/
    page.tsx              ← orchestrates all sections
    globals.css           ← shared tokens (already exists)
    page.module.css       ← hero styles (already exists)
  components/
    HeroSection.tsx
    FeaturesSection.tsx
    HowItWorksSection.tsx
    RisksSection.tsx
```

---

## Open Questions for Client

1. What is the actual install command / URL for OpenClaw?
2. Which AI models should be listed as officially supported?
3. Is there a pricing page or CTA destination for "Get Started"?
4. Should the Risks section use accordion (collapsed by default) to feel less alarming at first glance?
5. Any brand logo / mascot assets to include?
