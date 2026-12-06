<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg">
    <img alt="Iulian Petcu — Software Engineer · .NET/C#, Python &amp; Enterprise Automation" src="./assets/hero-dark.svg" width="100%">
  </picture>
</div>

<p align="center">
  <a href="mailto:petcuiulian@icloud.com"><img alt="Email Iulian Petcu" src="https://img.shields.io/badge/Email-petcuiulian%40icloud.com-0D9488?style=for-the-badge&logo=maildotru&logoColor=white"></a>
  <a href="#hiring-details--contact"><img alt="Open to Full-Time Roles" src="https://img.shields.io/badge/Open%20to-Full--Time%20%7C%20Remote%20(EU)%20%2F%20Timi%C8%99oara-1E293B?style=for-the-badge"></a>
  <a href="https://iulian880.github.io/food-heals/"><img alt="Live Web Demos" src="https://img.shields.io/badge/Live%20Demo-food--heals-22593B?style=for-the-badge"></a>
  <a href="https://iulian880.github.io/monster-slayer/"><img alt="Live Game Demo" src="https://img.shields.io/badge/Live%20Demo-monster--slayer-B45309?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="#recruiter-snapshot--at-a-glance">At a Glance</a>
  &nbsp;·&nbsp;
  <a href="#enterprise-automation-1000-hours-saved-annually">Enterprise (Sapilot)</a>
  &nbsp;·&nbsp;
  <a href="#fintech--desktop-systems">Fintech &amp; Desktop</a>
  &nbsp;·&nbsp;
  <a href="#interactive-web--frontend-engineering">Live Web Apps</a>
  &nbsp;·&nbsp;
  <a href="#how-i-engineer-software">Principles</a>
  &nbsp;·&nbsp;
  <a href="#technical-stack">Tech Stack</a>
  &nbsp;·&nbsp;
  <a href="#hiring-details--contact">Hiring &amp; Contact</a>
</p>

---

## Recruiter Snapshot — At a Glance

**Software Engineer (AI-Native Workflow)** with a **B.Sc. in Applied Computer Science** and **5+ years of Fortune Global 500 financial accounting experience** — combining business-domain fluency with spec-driven architecture and end-to-end delivery across **C# / .NET 10**, **Python**, and **React / TypeScript**.

- **AI-Native, Spec-Driven Workflow:** I own the problem framing, system architecture, business/risk rules, failure-mode design, and verification strategy, while orchestrating AI coding agents (Claude Code) to ship rapidly across multiple ecosystems without sacrificing reliability.
- **Proven Business Impact:** Built and shipped internal SAP & finance automation tools (**Sapilot** + companion reconciliation utilities) that **reclaimed 1,000+ hours/year** in live corporate operations — without admin rights, external RPA licenses, or SAP Scripting.
- **Production Engineering Rigor:** Every system is backed by clean architecture, crash-safe persistence (`SQLite WAL`), CI pipelines, and **2,451+ automated tests** (`1,486` private in Sapilot · `965` public across Finance OS, TGMT5 & NotiRelay).
- **Target Full-Time Roles:** Software Engineer (`.NET / C#`, `Python`, `Enterprise Automation`, `Product / Full-Stack`, `AI-Native Engineering`) · **EU Citizen** · **English (C1)**, **Romanian (Native)**, **German (B1)** · **Remote (EU)** or **Timișoara (Hybrid / On-site)**.

| Project | What It Solves (Plain English) | Core Stack | Verification / Access |
| :--- | :--- | :--- | :--- |
| **[`Sapilot`](#sapilot-v241--standalone-windows-sap-gui-servicenow--billing-automation-engine)** | Automates SAP billing, ServiceNow tickets, Outlook PDFs & Share archiving on locked-down corporate PCs (**1,000+ hrs/yr saved**) | `C#` · `.NET 10 WPF` · `SQLite` · `Edge CDP` | Private Enterprise · **1,486 tests** · [Screens ↓](#sapilot-v241--standalone-windows-sap-gui-servicenow--billing-automation-engine) |
| **[`finance-os`](https://github.com/iulian880/finance-os)** | Portable local-first desktop workspace for finance tasks, reminders, RO public holidays & 50-step transactional Undo | `C#` · `.NET 10 WPF` · `SQLite` | Public Code · **530 tests** · [Repo ↗](https://github.com/iulian880/finance-os) |
| **[`tgmt5`](https://github.com/iulian880/tgmt5)** | Fail-closed desktop execution & 16-rule risk engine turning Telegram trading signals into idempotent MetaTrader 5 orders | `Python 3.12` · `PySide6` · `SQLite WAL` | Public Code · **299 tests** · [Repo ↗](https://github.com/iulian880/tgmt5) |
| **[`noti-relay`](https://github.com/iulian880/noti-relay)** | Zero-dependency encrypted Windows tray utility forwarding Teams, Outlook, calendar & battery alerts to mobile via HTTPS | `C#` · `.NET 10 WPF` · `Windows Tray` · `HTTPS` | Public Code · **136 tests** · [Repo ↗](https://github.com/iulian880/noti-relay) |
| **[`food-heals`](https://github.com/iulian880/food-heals)** | Bilingual (`EN`/`RO`) organic culinary storefront with dietary filters, live macro ledger, 5-zone dispatch & **Lighthouse 100** | `React 19` · `TypeScript` · `Tailwind v4` · `GSAP` | **[Live Demo ↗](https://iulian880.github.io/food-heals/)** · [Repo ↗](https://github.com/iulian880/food-heals) |
| **[`monster-slayer`](https://github.com/iulian880/monster-slayer)** | 60fps HTML5 Canvas tactical reflex browser game with procedural Web Audio synthesis & deterministic daily runs | `React` · `TypeScript` · `HTML5 Canvas` · `Web Audio` | **[Play Live ↗](https://iulian880.github.io/monster-slayer/)** · [Repo ↗](https://github.com/iulian880/monster-slayer) |

---

## Enterprise Automation: 1,000+ Hours Saved Annually

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/impact-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/impact-light.svg">
    <img alt="Enterprise Automation Architecture — 1,000+ hours saved annually" src="./assets/impact-dark.svg" width="100%">
  </picture>
</div>

### `Sapilot (v2.4.1)` — Standalone Windows SAP GUI, ServiceNow & Billing Automation Engine
![Private Enterprise Repo](https://img.shields.io/badge/repository-Private%20Enterprise-6366F1?style=flat&labelColor=0F1629)
![Release v2.4.1](https://img.shields.io/badge/release-v2.4.1-38BDF8?style=flat&labelColor=0F1629)
![.NET 10 WPF | Win32](https://img.shields.io/badge/.NET%2010-WPF%20%7C%20Win32-512BD4?logo=dotnet&logoColor=white)
![Tests: 1,486](https://img.shields.io/badge/tests-1%2C486%20passing-238636)
![Zero SAP Scripting](https://img.shields.io/badge/SAP%20GUI%20Scripting-Not%20Required-F59E0B)

> **Business value:** Turns repetitive multi-system Order-to-Cash billing (ServiceNow → Excel → SAP GUI → Outlook → PDF binder → Share archive) into a guided, crash-safe workflow that saves **1,000+ team hours per year** with zero RPA licensing cost.

Full ground-up migration of the legacy Excel/VBA **Robot SAP** workbook into a **15-project `.NET 10` / WPF** standalone Windows application — built for locked-down corporate workstations where **SAP GUI Scripting is disabled**, **admin rights and RPA licenses are unavailable**, and **credentials cannot be stored in files**:

- **Focus-Safe SAP Automation & Adaptive Pacing:** Session-pinned SAP GUI control with status-bar verification, **1-click guided theme calibration** (Dark / Quartz / Belize), selectable speed profiles with automatic battery-aware throttling, and zero focus theft while operators work alongside it.
- **Authenticated ServiceNow Integration & Pre-Flight Preview:** Direct browser session integration over the operator's existing corporate SSO session (no external browser drivers or stored passwords), **1–2 s read-only Pre-Flight Form Preview** (verifying template, Net/VAT/Gross, Currency, PO, target Share folder & missing fields before touching SAP), live visual batch queue (`✓`, `⏳`, `⚠`, `⏭`) with rolling **ETA**, and automated approvals/resolution.
- **End-to-End Document, PDF, OCR & Share Pipeline:** Automated form recognition across 4 shipped ERP flows (298 steps, 12 templates), Excel-to-PDF rendering with fit-to-page layout, multi-document PDF binder assembly with OCR verification, adaptive Outlook mail capture, automatic Share archiving, and daily throughput reporting with CSV export.
- **Crash-Safe Recovery, Idle Monitoring & Diagnostic Bundles:** Strict `TEST`/`REAL` confirmation gates before any live write, pause & hot-corner kill switch, autonomous idle-triggered **SENTRY** monitor, workflow recorder for new SAP flows, SQLite WAL crash-safe checkpoints, and complete redacted **Black Box** diagnostic bundles (timings, extracted fields, binder plan & screenshots) captured on every stop.

<p align="center">
  <a href="./assets/sapilot/sapilot-banner.png">
    <img src="./assets/sapilot/sapilot-banner.png" alt="Sapilot — Automated SAP Billing Engine (WPF / .NET 10)" width="100%" />
  </a>
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="./assets/sapilot/03-pupitru-test.png">
        <img src="./assets/sapilot/03-pupitru-test.png" alt="Sapilot — Liquid Prism Pupitru Cockpit" width="100%" />
      </a>
      <br />
      <sub><strong>Sapilot Cockpit (<code>Pupitru</code>)</strong> — Liquid Prism WPF glass UI, 5 adaptive side-by-side breakpoints, pre-flight preview &amp; live batch queue</sub>
    </td>
    <td width="50%" valign="top">
      <a href="./assets/sapilot/05-confirmare-real.png">
        <img src="./assets/sapilot/05-confirmare-real.png" alt="Sapilot — Pre-Run REAL Confirmation" width="100%" />
      </a>
      <br />
      <sub><strong>Pre-Run REAL Confirmation &amp; Safe Recovery</strong> — Explicit SAP system, ticket scope &amp; exact side-effects before any write</sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>View More Sapilot Screens</strong> (Results &amp; Daily Summary, Read-Only Diagnostics &amp; Theme Calibration, Narrow Side-by-Side Strip &amp; Recorder)</summary>
  <br />
  <table>
    <tr>
      <td width="50%" valign="top">
        <a href="./assets/sapilot/11-rezultate.png">
          <img src="./assets/sapilot/11-rezultate.png" alt="Sapilot Results & Audit Journal" width="100%" />
        </a>
        <br />
        <sub><strong>Results &amp; Daily Reporting</strong> — Ticket-first invoice summary, Share/ServiceNow quick links, CSV export &amp; 7-day verification alerts</sub>
      </td>
      <td width="50%" valign="top">
        <a href="./assets/sapilot/16-diagnostic-rezultat.png">
          <img src="./assets/sapilot/16-diagnostic-rezultat.png" alt="Sapilot Diagnostics & Guided Theme Calibration" width="100%" />
        </a>
        <br />
        <sub><strong>Read-Only Diagnostics &amp; 1-Click Theme Calibration</strong> — Environment probes &amp; guided SAP status-icon calibration</sub>
      </td>
    </tr>
    <tr>
      <td width="50%" valign="top">
        <a href="./assets/sapilot/09-banda-detalii.png">
          <img src="./assets/sapilot/09-banda-detalii.png" alt="Sapilot Compact Side-by-Side Strip" width="100%" />
        </a>
        <br />
        <sub><strong>Adaptive Side-by-Side Strip (<code>XS</code>)</strong> — Zero-focus-theft compact HUD sitting beside SAP GUI</sub>
      </td>
      <td width="50%" valign="top">
        <a href="./assets/sapilot/13-invatare.png">
          <img src="./assets/sapilot/13-invatare.png" alt="Sapilot Workflow Recorder" width="100%" />
        </a>
        <br />
        <sub><strong>Win32 Workflow Recorder &amp; Interpreter</strong> — Record new SAP flows, learn Excel templates &amp; export redacted traces</sub>
      </td>
    </tr>
  </table>
</details>

<details>
  <summary><strong>Legacy Predecessor: <a href="https://github.com/iulian880/robot-sap">Robot SAP (Excel VBA · v4.12 — Discontinued)</a></strong> — Migrated to Sapilot</summary>
  <br />
  <p>
    Before migrating to standalone WPF/.NET 10 as <strong>Sapilot</strong>, the engine was originally engineered inside Excel VBA + Win32 API + a pure-Python MS-OVBA/CFB zero-Excel compiler across 47 modules and 25 headless test suites. Development on the VBA edition has been terminated; the sanitized public archive lives at <a href="https://github.com/iulian880/robot-sap"><strong><code>iulian880/robot-sap</code></strong></a> and the full VBA case study is preserved in <a href="./ROBOT-SAP-SHOWCASE.md"><strong><code>ROBOT-SAP-SHOWCASE.md</code></strong></a>.
  </p>
  <table>
    <tr>
      <td width="50%" valign="top">
        <a href="./ROBOT-SAP-SHOWCASE.md">
          <img src="./assets/robot-sap/01-pupitru-command-center.png" alt="Legacy Robot SAP VBA Command Center" width="100%" />
        </a>
        <br />
        <sub><strong>Legacy Robot SAP (VBA)</strong> — Original 5-breakpoint pure-VBA Pupitru command center</sub>
      </td>
      <td width="50%" valign="top">
        <a href="./ROBOT-SAP-SHOWCASE.md">
          <img src="./assets/robot-sap/02-pupitru-responsive-modes.png" alt="Legacy Robot SAP Responsive Breakpoints" width="100%" />
        </a>
        <br />
        <sub><strong>Responsive VBA Breakpoints</strong> — Foundation for Sapilot's native WPF Liquid Prism architecture</sub>
      </td>
    </tr>
  </table>
</details>

### Companion Finance Operations Automation Suite

Alongside **Sapilot** (and its VBA predecessor **Robot SAP**), I engineered a suite of internal finance tools that together save **1,000+ hours annually** across the team:
- **`Contorizator Facturi v2` (`invoice-counter`):** Daily invoice and ticket journal with single/bulk entry panel, search, open-items tracking, reporting, and monthly leasing checklist — built via a deterministic Python pipeline (`openpyxl` → LibreOffice recalculation → `.xlsm` VBA packager) verified by `pytest`.
- **Offline `VF04` Invoice-to-Order Sequence Reconciler (`se16-invoice-sorter`):** Zero-network single-file browser utility (`SheetJS` + Node.js `jsdom` test suite) that maps SAP `VF04` Sold-To-grouped billing numbers back into the exact original sales-order sequence while blocking count mismatches, duplicates, or malformed document IDs.
- **ERP Mass-Upload & Intercompany Recharge Pipelines:** Automated Python and VBA validation, transformation, and batch-generation tools for high-volume ERP mass uploads and monthly cost-charge forwarding.

---

## Fintech & Desktop Systems

Three standalone public systems engineered end-to-end with **965 automated tests**, clean architecture, CI pipelines, and fail-closed safety controls.

### [`tgmt5`](https://github.com/iulian880/tgmt5) — Risk-Controlled Telegram → MetaTrader 5 Copy-Trading Engine
[![Tests](https://github.com/iulian880/tgmt5/actions/workflows/tests.yml/badge.svg)](https://github.com/iulian880/tgmt5/actions/workflows/tests.yml)
[![Build Windows exe](https://github.com/iulian880/tgmt5/actions/workflows/build.yml/badge.svg)](https://github.com/iulian880/tgmt5/actions/workflows/build.yml)
![Python 3.12+](https://img.shields.io/badge/Python-3.12%2B-3776AB?logo=python&logoColor=white)
![Tests: 299](https://img.shields.io/badge/tests-299%20passing-238636)

> **Business value:** Eliminates human execution mistakes and emotional over-trading by enforcing deterministic signal parsing, strict drawdown limits, and full auditability before any order reaches the broker.

Windows desktop execution engine (`PySide6 + qasync`, `Telethon`, `SQLite WAL`, official `MetaTrader5` API) engineered so **every failure mode defaults to doing nothing**:
- **Deterministic signal parser** (zero LLM hallucination risk) with strict geometry, negation, and conditional guards; ambiguous messages route to Manual Review.
- **16-rule persisted Risk Engine** (daily loss & drawdown lockouts, streak circuit breaker, correlated exposure, margin, spread, UTC sessions) + broker-driven `order_calc_profit()` sizing across 6 modes.
- **Idempotent commit-before-send execution:** every order leg commits to SQLite with a unique `TG<sig>L<leg>` tag before dispatch and reconciles positions, pending orders, and 7-day deal history before any bounded retry.
- **Double `AccountGuard`**, monitor-only startup, 3-step typed confirmation for real accounts, OS Keyring secrets with automatic log redaction, and an offline `--sandbox` simulator.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/iulian880/tgmt5">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/01-dashboard.png">
          <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/light/01-dashboard.png">
          <img alt="TGMT5 — Risk-Controlled Trading Dashboard" src="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/01-dashboard.png" width="100%">
        </picture>
      </a>
      <br />
      <sub><strong>Trading Dashboard (Adaptive Dark/Light)</strong> — Live P&amp;L telemetry, account guard status &amp; emergency stop (<code>--sandbox</code>)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/iulian880/tgmt5">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/02-signals.png">
          <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/light/02-signals.png">
          <img alt="TGMT5 — Live Signal Monitor & Manual Review Queue" src="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/02-signals.png" width="100%">
        </picture>
      </a>
      <br />
      <sub><strong>Live Signal Monitor &amp; Review Queue</strong> — Deterministic parser timeline &amp; fail-closed manual review for ambiguous messages</sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>View More TGMT5 Screens</strong> (Open Positions, 16-Rule Risk Console, Trade History Analytics &amp; Account Guard)</summary>
  <br />
  <table>
    <tr>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/tgmt5">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/03-positions.png">
            <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/light/03-positions.png">
            <img alt="TGMT5 — Open Positions & Pending Orders" src="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/03-positions.png" width="100%">
          </picture>
        </a>
        <br />
        <sub><strong>Open Positions &amp; Pending Orders</strong> — Real-time leg tracking, SL/TP protection &amp; idempotent reconciliation</sub>
      </td>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/tgmt5">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/04-risk.png">
            <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/light/04-risk.png">
            <img alt="TGMT5 — Risk Console & Position Sizing Preview" src="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/04-risk.png" width="100%">
          </picture>
        </a>
        <br />
        <sub><strong>16-Rule Risk Console &amp; Sizing Preview</strong> — Daily drawdown limits, streak breakers &amp; broker-driven lot calculation</sub>
      </td>
    </tr>
    <tr>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/tgmt5">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/06-history.png">
            <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/light/06-history.png">
            <img alt="TGMT5 — Trade History & Performance Analytics" src="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/06-history.png" width="100%">
          </picture>
        </a>
        <br />
        <sub><strong>Trade History &amp; Performance Analytics</strong> — Win rate, expectancy &amp; per-source execution metrics</sub>
      </td>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/tgmt5">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/08-connection.png">
            <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/light/08-connection.png">
            <img alt="TGMT5 — Connection, Account Guard & Execution Modes" src="https://raw.githubusercontent.com/iulian880/tgmt5/main/docs/screenshots/08-connection.png" width="100%">
          </picture>
        </a>
        <br />
        <sub><strong>Connection &amp; Double AccountGuard</strong> — Monitor-only default &amp; 3-step typed confirmation for live accounts</sub>
      </td>
    </tr>
  </table>
</details>

---

### [`finance-os`](https://github.com/iulian880/finance-os) — Local-First Finance Operations Workspace
![C# / .NET 10](https://img.shields.io/badge/C%23-.NET%2010%20WPF-512BD4?logo=dotnet&logoColor=white)
![SQLite + Dapper + FTS5](https://img.shields.io/badge/Storage-SQLite%20WAL%20%2B%20FTS5-003B57?logo=sqlite&logoColor=white)
![Tests: 530](https://img.shields.io/badge/tests-530%20passing-238636)

> **Business value:** Gives finance & accounting teams a fast, zero-install task, deadline, and Romanian holiday workspace that works completely offline on restricted corporate laptops.

Single-file portable Windows desktop workspace (`WPF`, `CommunityToolkit.Mvvm`, `Dapper`, `SQLite`) tailored for finance/accounting routines on locked-down machines (no install, no cloud):
- **6-project Clean Architecture** with dependency rules enforced automatically by `FinanceOS.Architecture.Tests` and a domain core decoupled from UI, storage, and Windows APIs.
- **Transactional 50-action Undo** across multi-entity batches, statement-by-statement checksummed SQL migrations, integrity checks on startup, and automated daily/pre-migration backup recovery.
- **Deterministic reminder scheduling** via `TimeProvider` / `FakeTimeProvider` (reconciling Windows scheduled toasts fired while closed), diacritic-insensitive FTS5 command palette, computed Romanian Orthodox Easter holidays, and live zero-restart **EN/RO** localization.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/iulian880/finance-os">
        <img alt="Finance OS — Overview Dashboard (Light Theme)" src="https://raw.githubusercontent.com/iulian880/finance-os/main/docs/screenshots/overview-light.png" width="100%">
      </a>
      <br />
      <sub><strong>Overview Workspace (Light Theme)</strong> — Daily counters, top 3 priorities &amp; timeline (<code>--seed</code>)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/iulian880/finance-os">
        <img alt="Finance OS — Tasks & Details Panel (Dark Theme)" src="https://raw.githubusercontent.com/iulian880/finance-os/main/docs/screenshots/tasks-details-dark.png" width="100%">
      </a>
      <br />
      <sub><strong>Tasks &amp; Inline Details Panel (Dark Theme)</strong> — Smart views, quick add, reminders &amp; 50-action transactional Undo</sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>View More Finance OS Screens</strong> (Calendar with RO Holidays, Romanian Dark UI, My Day &amp; Settings)</summary>
  <br />
  <table>
    <tr>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/finance-os">
          <img alt="Finance OS — Month Calendar with Romanian Public Holidays" src="https://raw.githubusercontent.com/iulian880/finance-os/main/docs/screenshots/calendar-light.png" width="100%">
        </a>
        <br />
        <sub><strong>Month Calendar &amp; Holiday Engine</strong> — Due dates, weekends &amp; computed Romanian Orthodox Easter public holidays</sub>
      </td>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/finance-os">
          <img alt="Finance OS — Romanian Interface (Dark Theme)" src="https://raw.githubusercontent.com/iulian880/finance-os/main/docs/screenshots/overview-ro-dark.png" width="100%">
        </a>
        <br />
        <sub><strong>Zero-Restart Bilingual UI (Română · Dark)</strong> — Live EN/RO switching with diacritic-insensitive SQLite FTS5 search</sub>
      </td>
    </tr>
    <tr>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/finance-os">
          <img alt="Finance OS — My Day Focus View" src="https://raw.githubusercontent.com/iulian880/finance-os/main/docs/screenshots/my-day-light.png" width="100%">
        </a>
        <br />
        <sub><strong>My Day Focus Queue</strong> — Overdue, today &amp; tomorrow triage with inline inspector</sub>
      </td>
      <td width="50%" valign="top">
        <a href="https://github.com/iulian880/finance-os">
          <img alt="Finance OS — Settings, Themes & Accents" src="https://raw.githubusercontent.com/iulian880/finance-os/main/docs/screenshots/settings-dark.png" width="100%">
        </a>
        <br />
        <sub><strong>Settings &amp; Custom Design System</strong> — Simple/Advanced mode, theme &amp; accent colors, language &amp; backup controls</sub>
      </td>
    </tr>
  </table>
</details>

---

### [`noti-relay`](https://github.com/iulian880/noti-relay) — Zero-Dependency Windows Desktop Notification Relay
[![Build Windows exe](https://github.com/iulian880/noti-relay/actions/workflows/build.yml/badge.svg)](https://github.com/iulian880/noti-relay/actions/workflows/build.yml)
![C# / .NET 10](https://img.shields.io/badge/C%23-.NET%2010%20WPF-512BD4?logo=dotnet&logoColor=white)
![Zero Runtime Deps](https://img.shields.io/badge/runtime%20deps-0-0D9488)
![Tests: 136](https://img.shields.io/badge/tests-136%20passing-238636)

> **Business value:** Keeps remote and hybrid professionals responsive to critical Teams, Outlook, and meeting alerts away from their desk without installing bloated cloud agents or exposing secrets.

Portable Windows tray utility (**zero runtime NuGet dependencies**, signed sparse-MSIX / single `.exe`, no admin rights) forwarding Microsoft Teams messages, Outlook desktop notifications, classic Outlook calendar updates & reminders, and laptop low-battery warnings over HTTPS via `ntfy`:
- **Local user-level encryption & crash-safe queue:** Windows DPAPI encryption for per-category ntfy topics and an atomic, durable local delivery queue.
- **Resilient delivery & operator controls:** exponential outage backoff, strict FIFO HTTP 429 rate-limit pacing, launch backlog confirmation gate, instant kill-switch, privacy-first redacting logs, and a read-only network diagnostics probe.

<details>
  <summary><strong>View NotiRelay Windows Desktop UI</strong> (<code>noti-relay</code>)</summary>
  <br />
  <p align="center">
    <a href="https://github.com/iulian880/noti-relay">
      <img alt="NotiRelay — Windows Notification Relay UI" src="https://raw.githubusercontent.com/iulian880/noti-relay/main/docs/screenshots/main-active.png" width="520">
    </a>
  </p>
</details>

---

## Interactive Web & Frontend Engineering

Complete ground-up re-architecture of two legacy 2020 repositories into modern, zero-backend interactive web applications deployed via GitHub Actions to GitHub Pages.

### [`monster-slayer`](https://github.com/iulian880/monster-slayer) — Solar Eclipse Monolith: Tactical Reflex Browser Battler
[![Deploy Monster Slayer](https://github.com/iulian880/monster-slayer/actions/workflows/deploy.yml/badge.svg)](https://github.com/iulian880/monster-slayer/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-iulian880.github.io%2Fmonster--slayer-E5A91C)](https://iulian880.github.io/monster-slayer/)
![React + TypeScript + Vite](https://img.shields.io/badge/Stack-React%20%2B%20TypeScript%20%2B%20Vite-3178C6?logo=typescript&logoColor=white)
![HTML5 Canvas + Web Audio](https://img.shields.io/badge/Engine-HTML5%20Canvas%20%2B%20Web%20Audio%20API-D97706)

Play-First tactical reflex monster-slaying game and interactive studio monograph (**[Play Live ↗](https://iulian880.github.io/monster-slayer/)**):
- **Deterministic 4-Action Combat + Live Solar Corona Timing Arc:** Distills combat to `Strike [1]`, `Rupture [2]`, `Mend [3]`, and `Pact [4]` against telegraphed Sovereign intent, paired with a 60fps HTML5 Canvas timing needle that rewards precision with **`1.75×` Perfect Strikes**, **Counter-Parries**, and **Posture Shatters**.
- **Eclipse Altar, *Double or Dust* Wager & Deterministic Daily Seed:** Between acts, claim build-defining Relics or risk accumulated bounty on an Overdrive escalation; every UTC day generates a deterministic Daily Run via a `Mulberry32` PRNG alongside an interactive Canvas Bestiary Monograph and procedural Web Audio synthesis.

---

### [`food-heals`](https://github.com/iulian880/food-heals) — Bilingual (EN/RO) Organic Culinary & Daily Nutrition Platform
[![Deploy food-heals](https://github.com/iulian880/food-heals/actions/workflows/deploy.yml/badge.svg)](https://github.com/iulian880/food-heals/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-iulian880.github.io%2Ffood--heals-22593B)](https://iulian880.github.io/food-heals/)
![React 19 + TypeScript 5.8](https://img.shields.io/badge/Stack-React%2019%20%2B%20TypeScript%205.8%20%2B%20Vite%206-3178C6?logo=typescript&logoColor=white)
![Tailwind v4 + GSAP](https://img.shields.io/badge/UI-Tailwind%20v4%20%2B%20GSAP%20%2B%20EN%2FRO-0D9488)
![Lighthouse 100](https://img.shields.io/badge/Lighthouse-A11y%20100%20%7C%20Best%20100%20%7C%20SEO%20100-238636)

Editorial bilingual (**English / Romanian**) storefront and interactive ordering platform for organic chef-crafted meals across the Timișoara metropolitan area (**[View Live ↗](https://iulian880.github.io/food-heals/)**):
- **Co-Equal Bilingual Parity (`EN` / `RO`) & *Midnight Olive & Warm Paper* Editorial System:** Instant zero-reload language and currency (`EUR` / `lei`) switching with full Romanian diacritics, self-hosted typography (`STIX Two Text`, `Onest`, `JetBrains Mono`), zero external font or image requests, and **Lighthouse 100/100/100** scores (Accessibility, Best Practices, SEO) across desktop and mobile.
- **Interactive Harvest Menu, 5-Zone Sync & Automated QA:** Dietary filtering (*Plant-led*, *Protein-rich*, *Light & fresh*), Dish Detail Modal with tabular macros & farm provenance, synchronized 5-zone dispatch board (*Timișoara, Giroc, Dumbrăvița, Moșnița, Ghiroda*), persistent slide-over Bag Drawer with keyboard focus-trap accessibility, and a scripted browser verification harness (`320px`–`1440px`).

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://iulian880.github.io/monster-slayer/">
        <img alt="Monster Slayer — Solar Eclipse Monolith Live Arena" src="https://raw.githubusercontent.com/iulian880/monster-slayer/master/docs/screenshots/arena-desktop.png" width="100%">
      </a>
      <br />
      <sub><strong>Monster Slayer</strong> — HTML5 Canvas solar-corona timing arena, telegraphed intent &amp; procedural Web Audio (<a href="https://iulian880.github.io/monster-slayer/">Live Demo ↗</a>)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://iulian880.github.io/food-heals/">
        <img alt="food-heals — Bilingual Organic Culinary Platform" src="https://raw.githubusercontent.com/iulian880/food-heals/master/docs/design-review/1440-en-hero.jpg" width="100%">
      </a>
      <br />
      <sub><strong>food-heals</strong> — Bilingual (EN/RO) editorial storefront, 5-zone Timișoara sync &amp; interactive macro ledger (<a href="https://iulian880.github.io/food-heals/">Live Demo ↗</a>)</sub>
    </td>
  </tr>
</table>

---

## How I Engineer Software

- **AI-native, spec-driven delivery:** I combine a B.Sc. in Applied Computer Science and 5+ years of enterprise finance operations with AI coding agents (Claude Code) to ship rapidly across .NET, Python, and React/TypeScript — keeping direct human ownership over problem framing, architecture, business/risk rules, failure handling, and verification.
- **Fail-closed by default:** Ambiguous trading signals escalate to manual review instead of guessing (`tgmt5`); unexpected SAP dialogs and unverified status icons halt fail-closed and offer safe step resume (`Sapilot`); missed notifications wait for explicit confirmation (`noti-relay`).
- **Idempotency & crash recovery first:** Every order commits to SQLite WAL before broker dispatch (`tgmt5`); SAP/ServiceNow runs persist granular closure checkpoints in SQLite WAL and verify PDF attachments byte-for-byte (`Sapilot`); persistent queues swap atomically (`noti-relay`); SQL migrations enforce checksums inside per-migration transactions (`finance-os`).
- **Deterministic core, automated verification:** Business logic, risk rules, parsers, and scheduling stay decoupled from UI and external I/O so they run in fast automated suites (**2,451+ automated tests** — `1,486` private enterprise in Sapilot + `965` public across Finance OS, TGMT5 & NotiRelay, plus Lighthouse 100 browser checks on `food-heals`).
- **Engineered for real-world constraints:** Single portable executables, minimal or zero runtime dependencies, per-user storage without administrator rights, OS-level secret hygiene, and automatic secret redaction in logs.

---

## Technical Stack

| Domain | Technologies & Craft |
|---|---|
| **AI-Native Workflow** | Agentic & AI-assisted engineering (Claude Code, LLM workflows), spec-driven design, failure-mode modeling, automated QA |
| **Stacks (AI-Assisted Delivery)** | C# (.NET 10), Python (3.12+), TypeScript, JavaScript, SQL, VBA |
| **Desktop & Web UI** | WPF (MVVM), PySide6 / Qt, React 19, Vite, Tailwind CSS v4, HTML5 Canvas, GSAP, WCAG AA accessibility |
| **Data & Persistence** | SQLite (WAL, full-text search, transactional migrations), SQLAlchemy, Alembic |
| **Enterprise Automation** | SAP GUI & ServiceNow automation (Edge CDP), PDF/OCR pipelines, Classic Outlook automation, Excel/VBA build & reconciliation pipelines |
| **Testing & Delivery** | `xUnit v3`, `pytest`, Architecture Tests, Lighthouse & browser QA harnesses, GitHub Actions CI/CD |
| **Domain Depth** | Finance & accounting operations, Order-to-Cash (O2C), reconciliation & controls, trading risk management, bilingual EN/RO UX |

---

## Hiring Details & Contact

| | |
| :--- | :--- |
| **Target Roles** | Software Engineer — **C# / .NET**, **Python**, **Desktop / Backend**, **Enterprise Automation**, **Full-Stack** |
| **Location & Availability** | Timișoara, Romania · Open to **Full-Time Remote (EU)** and **Timișoara (Hybrid / On-site)** |
| **Work Authorization** | **EU Citizen (Romania)** — authorized to work across the European Union without sponsorship |
| **Background** | **B.Sc. in Applied Computer Science** (West University of Timișoara, 2017–2020) + **5+ years Fortune Global 500 Financial Accounting** (O2C, ERP/SAP, Audit & Controls) |
| **Languages** | **Romanian** (Native) · **English** (C1 — Cambridge CAE) · **German** (B1) |
| **Currently Exploring** | RAG pipelines over financial documents, FastAPI & containerized backend services |
| **Direct Contact** | **[petcuiulian@icloud.com](mailto:petcuiulian@icloud.com)** — happy to share CV, architecture walkthroughs, or live demos of Sapilot on request |

<p align="center">
  <a href="mailto:petcuiulian@icloud.com"><img alt="Contact Iulian Petcu" src="https://img.shields.io/badge/Let's%20Talk-petcuiulian%40icloud.com-0D9488?style=for-the-badge&logo=maildotru&logoColor=white"></a>
</p>
