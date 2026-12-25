# Iulian Petcu

**AI Product Builder** · Timișoara, Romania · Open to remote roles across the EU and hybrid work · **[Portfolio](https://iulianpetcu.pages.dev/)** · [CV](https://iulianpetcu.pages.dev/resume/Iulian-Petcu-CV-EN.pdf) · [Email](mailto:petcuiulian@icloud.com)

I build Windows and web apps with AI coding agents. I define the requirements, split the work among agents, test how the software handles exceptions and decide what to ship.

I’ve spent **6+ years in finance operations at Bosch**. I estimate that my billing, invoice tracking and reconciliation tools save **2,000+ hours a year** in total.

## Sapilot

<p>
  <a href="https://github.com/iulian880/iulian880/blob/main/ROBOT-SAP-SHOWCASE.md"><picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/sapilot-v3/hero-phone-dark.webp">
    <source media="(max-width: 600px)" srcset="assets/sapilot-v3/hero-phone-light.webp">
    <source media="(prefers-color-scheme: dark)" srcset="assets/sapilot-v3/hero-dark.webp">
    <img src="assets/sapilot-v3/hero-light.webp" width="100%" alt="Sapilot. From a ServiceNow ticket to an SAP invoice, without retyping a field.">
  </picture></a>
</p>

Sapilot takes a billing request from ServiceNow, enters the invoice in SAP and closes the ticket. It has processed **2,000+ invoices** with no data entry errors observed, and I estimate it’s **at least 50% faster** than our most experienced operator.

I built the first version, Robot SAP, from scratch in Excel VBA, then moved it to a native Windows app in C# and WPF.

If a run stops while SAP is saving an invoice, Sapilot doesn’t guess. It asks a person to check SAP, then continues from the right step.

[Read the Sapilot case study](https://github.com/iulian880/iulian880/blob/main/ROBOT-SAP-SHOWCASE.md) · [Try the simulation](https://iulianpetcu.pages.dev/work/sapilot)

## Terafolio

I built [Terafolio](https://github.com/iulian880/terafolio) for psychotherapists who need to work offline. It encrypts session notes on the device before syncing them. When two devices edit the same note, the author can compare both versions and merge them.

[Watch the two-device demo](https://github.com/iulian880/terafolio#when-two-devices-edit-the-same-note) · [Read the specification](https://github.com/iulian880/terafolio/blob/main/docs/superpowers/plans/2026-12-13-terafolio-v2-etapa2-biblioteca-dosar-protocol.md) · [Explore the merge logic](https://github.com/iulian880/terafolio/blob/main/apps/web/src/sync/merge.ts) · [See the Playwright test](https://github.com/iulian880/terafolio/blob/main/apps/e2e/tests/offline-provisional-conflict.spec.ts)

## Windows applications

| Project | What you can try |
| --- | --- |
| [Finance OS](https://github.com/iulian880/finance-os) · C#, WPF, SQLite | Plan recurring deadlines. If one task changes after a batch edit, undo protects the newer work. |
| [TGMT5](https://github.com/iulian880/tgmt5) · Python, PySide6 | Review trading signals with a simulated broker. See how the app handles an ambiguous message or a delayed response. |
| [NotiRelay](https://github.com/iulian880/noti-relay) · C#, .NET | See how the app queues alerts during an outage and lets the user decide whether to send missed alerts after reconnecting. |

## Browser demos

- [Food Heals](https://iulian880.github.io/food-heals/) · Add a dish and switch between English and Romanian. A [browser test](https://github.com/iulian880/food-heals/blob/master/scripts/verify-bag.mjs) checks that the cart keeps the same dish and quantity on mobile and desktop.
- [Between Layers](https://iulian880.github.io/between-layers-therapy-demo/#proiect) · Personalize the cover of a fictional therapy practice website.
- [Monster Slayer](https://iulian880.github.io/monster-slayer/) · Try a browser timing game with a repeatable daily challenge.

## Skills and tools

- **Agentic programming** · Codex, Claude Code, multi-agent workflows, requirements analysis and acceptance criteria
- **Finance automation** · SAP ERP, Order to Cash, Excel VBA, ServiceNow and reconciliation
- **Application development** · C#, .NET, WPF, Python, TypeScript, React, PostgreSQL and SQLite
- **Testing** · Playwright, xUnit, pytest and GitHub Actions
