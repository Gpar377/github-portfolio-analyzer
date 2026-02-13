<h1 align="center">
  <br>
  <img src="https://img.icons8.com/3d-fluency/94/github.png" alt="GitProfile Analyzer" width="80">
  <br>
  GitProfile Analyzer
  <br>
</h1>

<h3 align="center">🔍 Turn Your GitHub Into Recruiter-Ready Proof</h3>

<p align="center">
  <a href="#features"><img src="https://img.shields.io/badge/Features-8-7c3aed?style=for-the-badge" alt="Features"></a>
  <a href="#scoring-dimensions"><img src="https://img.shields.io/badge/Scoring_Dimensions-6-06b6d4?style=for-the-badge" alt="Scoring"></a>
  <a href="#tech-stack"><img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js" alt="Next.js"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License"></a>
</p>

<p align="center">
  <b>An AI-powered GitHub profile analysis tool that scores your portfolio across 6 recruiter-focused dimensions and provides actionable recommendations to make your projects stand out.</b>
</p>

---

## 📺 Demo Video

> **🎥 [Watch the full demo walkthrough here]()**
> 
> *(Screen recording of the live, working application)*

<!-- Replace the link above with your actual screen recording URL -->

---

## 🚀 The Problem

For many students and early-career developers, **GitHub is their primary portfolio**. Yet most profiles fail to communicate real skill, impact, or consistency to recruiters:

- ❌ Incomplete READMEs and poor documentation
- ❌ Unclear project explanations and missing context
- ❌ Inconsistent commit history and activity gaps
- ❌ No objective way to assess profile quality
- ❌ Projects fail to signal real-world relevance

**A strong GitHub profile opens doors. A weak one silently closes them.**

## 💡 The Solution

**GitProfile Analyzer** accepts a GitHub profile URL, deep-scans public repositories and activity, and generates:

1. **📊 Objective Portfolio Score** — Weighted score across 6 dimensions (0-100) with letter grade (S/A/B/C/D/F)
2. **✅ Strengths Analysis** — What recruiters will notice positively
3. **🚩 Red Flags Detection** — Issues that could hurt your chances
4. **💡 Actionable Recommendations** — Specific, prioritized improvement steps with repo references
5. **📦 Per-Repo Analysis** — Individual repository scoring and tier labels
6. **📈 Activity Heatmap** — GitHub-style contribution visualization
7. **🔤 Language Distribution** — Technology stack breakdown with percentages

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎯 **6-Dimension Scoring** | Documentation, Code Structure, Activity, Organization, Impact, Technical Depth |
| 📊 **Animated Score Gauge** | Beautiful SVG ring with real-time counting animation |
| ✅🚩 **Strengths & Red Flags** | Two-column recruiter-perspective insight panels |
| 💡 **Smart Recommendations** | Priority-ordered with impact levels (High/Medium/Low) and specific repo references |
| 📦 **Repository Cards** | Grid of analyzed repos with tier badges, language colors, README status |
| 📈 **Activity Heatmap** | 6-month contribution visualization with day-level detail |
| 🔤 **Language Breakdown** | Color-coded distribution bar with percentages |
| 🌙 **Premium Dark UI** | Glassmorphism, gradient accents, smooth animations, fully responsive |

---

## 📐 Scoring Dimensions

| Dimension | Weight | What It Measures |
|-----------|--------|-----------------|
| 📝 **Documentation Quality** | 25% | README presence, length, sections (install/usage/screenshots), repo descriptions, badges |
| 🏗️ **Code Structure** | 20% | `.gitignore`, license, project configs, naming conventions, original vs forked |
| 📊 **Activity Consistency** | 20% | Recent commits, push frequency, day/week distribution, streaks, account age ratio |
| 🗂️ **Repo Organization** | 15% | Topics/tags, profile completeness (bio, location, blog), homepage URLs, cleanup ratio |
| 🌟 **Project Impact** | 10% | Stars, forks, watchers, issue engagement, real-world project signaling |
| 🔬 **Technical Depth** | 10% | Language diversity, codebase complexity, full-stack indicators |

**Overall Score → Letter Grade:**

| Grade | Score Range | Label |
|-------|------------|-------|
| **S** | 95-100 | Outstanding |
| **A** | 85-94 | Excellent |
| **B** | 70-84 | Good |
| **C** | 55-69 | Needs Work |
| **D** | 40-54 | Poor |
| **F** | 0-39 | Critical |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | React framework with App Router, Server Components |
| **GitHub REST API** | Fetching profiles, repos, commits, languages, READMEs, events |
| **Vanilla CSS** | Custom design system with CSS Modules, glassmorphism, animations |
| **Google Fonts** | Inter (sans-serif) + JetBrains Mono (monospace) |

---

## 📦 Installation & Setup

### Prerequisites
- **Node.js** 18+ installed
- **npm** or **yarn**

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Gpar377/github-portfolio-analyzer.git
cd github-portfolio-analyzer

# 2. Install dependencies
npm install

# 3. (Optional) Add GitHub token for higher API rate limits
cp .env.example .env.local
# Edit .env.local and add your GitHub Personal Access Token
# Create one at: https://github.com/settings/tokens (no scopes needed)

# 4. Run the development server
npm run dev

# 5. Open http://localhost:3000 in your browser
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | Optional | GitHub Personal Access Token for 5,000 req/hr (vs 60/hr without) |

---

## 🧠 How It Works

```
┌─────────────────────┐
│   User enters URL   │
│  github.com/user    │
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│   API Route         │
│   /api/analyze      │
│                     │
│  • Fetch profile    │
│  • Fetch repos (100)│
│  • Fetch languages  │
│  • Fetch READMEs    │
│  • Fetch events     │
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│   Scoring Engine    │
│   (scoring.js)      │
│                     │
│  6 dimensions ─────►│── Overall Score
│  Strengths ────────►│── Letter Grade
│  Red Flags ────────►│── Insights
│  Recommendations ──►│── Action Items
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│   Results Dashboard │
│                     │
│  • Score Gauge      │
│  • Dimension Bars   │
│  • Strengths/Flags  │
│  • Recommendations  │
│  • Repo Cards       │
│  • Activity Heatmap │
│  • Language Chart   │
└─────────────────────┘
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/analyze/route.js   ← GitHub API integration + analysis endpoint
│   ├── globals.css            ← Design system (variables, animations, theme)
│   ├── layout.js              ← Root layout with SEO metadata
│   ├── page.js                ← Main page (input → loading → results)
│   └── page.module.css        ← Page-level styles
├── lib/
│   └── scoring.js             ← 6-dimension scoring engine
└── components/
    ├── HeroSection.js         ← Landing page with animated orbs & URL input
    ├── LoadingState.js        ← Multi-step analysis progress animation
    ├── ProfileHeader.js       ← User avatar, bio, location, follower stats
    ├── ScoreCard.js           ← Animated SVG score gauge + dimension bars
    ├── StrengthsRedFlags.js   ← Two-column recruiter insights panel
    ├── Recommendations.js     ← Priority-ordered improvement suggestions
    ├── RepoCards.js           ← Repository analysis card grid
    ├── ActivityHeatmap.js     ← GitHub-style contribution heatmap
    └── LanguageChart.js       ← Language distribution bar chart
```

---

## 🎯 What Users Learn

After using GitProfile Analyzer, a student walks away knowing:

- ✅ **How strong their profile is** — objective score across 6 dimensions
- ✅ **What recruiters notice first** — strengths highlighted from a hiring perspective
- ✅ **Which repos to improve or archive** — specific repos flagged with improvement tips
- ✅ **How to make projects more impressive** — actionable, non-generic recommendations
- ✅ **Clear next steps** — priority-ordered roadmap to become recruiter-ready

---

## 🏆 Hackathon Submission

This project was built for the **UnsaidTalks GitHub Portfolio Analyzer & Enhancer** hackathon.

### MVP Requirements Met:
- ✅ Accepts GitHub profile URL as input
- ✅ Fetches public data from GitHub API
- ✅ Generates structured GitHub Portfolio Score (6 dimensions, weighted)
- ✅ Provides 3-8 actionable improvement suggestions
- ✅ Displays results in a clean, user-friendly interface
- ✅ Working prototype (not a mockup)

### Analysis Coverage:
- ✅ Public repositories (up to 100)
- ✅ README and documentation quality
- ✅ Code structure and organization
- ✅ Commit frequency and consistency
- ✅ Language usage and diversity
- ✅ Issue and pull request activity
- ✅ Repository completeness and impact signaling
- ✅ Profile completeness

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Gopa Parthiv** — [@Gpar377](https://github.com/Gpar377)

> *Built with ❤️ for developers who want to stand out*

---

<p align="center">
  <b>⭐ Star this repo if you found it useful!</b>
</p>
