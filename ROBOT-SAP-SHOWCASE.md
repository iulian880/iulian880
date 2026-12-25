[← Iulian Petcu](https://github.com/iulian880)

<p>
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/sapilot-v3/hero-phone-dark.webp">
    <source media="(max-width: 600px)" srcset="assets/sapilot-v3/hero-phone-light.webp">
    <source media="(prefers-color-scheme: dark)" srcset="assets/sapilot-v3/hero-dark.webp">
    <img src="assets/sapilot-v3/hero-light.webp" width="100%" alt="Sapilot. From a ServiceNow ticket to an SAP invoice, without retyping a field. The app window shows a run that stopped at step 56 of 84 and asks whether the invoice exists in SAP.">
  </picture>
</p>

# Sapilot

I work in finance at Bosch. For every billing request, I used to copy the details from ServiceNow into SAP by hand. So I built a Windows app that does it.

**[Try the simulation and read the case study](https://iulianpetcu.pages.dev/work/sapilot)** · [Read my CV (PDF)](https://iulianpetcu.pages.dev/resume/Iulian-Petcu-CV-EN.pdf) · [See my other projects](https://iulianpetcu.pages.dev) · [Email me](mailto:petcuiulian@icloud.com)

<p>
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/sapilot-v3/stats-phone-dark.webp">
    <source media="(max-width: 600px)" srcset="assets/sapilot-v3/stats-phone-light.webp">
    <source media="(prefers-color-scheme: dark)" srcset="assets/sapilot-v3/stats-dark.webp">
    <img src="assets/sapilot-v3/stats-light.webp" width="100%" alt="2,000+ invoices processed automatically. 0 data entry errors observed. At least 50% faster than our most experienced operator, by my estimate. 2,000+ hours saved a year by all my finance tools together, by my estimate.">
  </picture>
</p>

## When a run stops while SAP is saving

Typing into SAP is the easy part. The hard part is a run that stops just as SAP saves the invoice. Start over and the customer may get a second one. Assume it worked and they may get none.

This is one of the four billing flows, step by step.

<p>
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/sapilot-v3/run-phone-dark.webp">
    <source media="(max-width: 600px)" srcset="assets/sapilot-v3/run-phone-light.webp">
    <source media="(prefers-color-scheme: dark)" srcset="assets/sapilot-v3/run-dark.webp">
    <img src="assets/sapilot-v3/run-light.webp" width="100%" alt="One of the four billing flows has 84 steps. Step 56 saves the invoice. If the run stops during the save or after it, there are three cases. If the invoice number is on record, the run can continue from where it stopped. If there is no number but a person finds the invoice in SAP, the run continues after step 56. If there is no number and no invoice, step 56 runs again.">
  </picture>
</p>

Sapilot notes that it’s about to save before it saves. If it can’t prove what happened next, it stops and asks a person to look in SAP. After a crash, it asks even when it already has the number.

<p>
  <a href="https://iulianpetcu.pages.dev/work/sapilot#demo"><img src="assets/sapilot-v3/film.webp" width="100%" alt="A 37-second film made from real screens of the app. It lists what it will do, asks for one confirmation, stops at step 56, asks a person to check SAP, and shows the log."></a>
</p>

*Real screens of version 3 with demo data. No SAP system was connected. [Watch the film with playback controls](https://iulianpetcu.pages.dev/work/sapilot#demo).*

## One invoice, start to finish

1. **Shows what it will do.** Before a person starts a REAL run, a card lists the ticket and the main effects, then waits for confirmation.
2. **Reads the request.** It opens the ServiceNow ticket and reads the billing form attached to it, using OCR when a form needs it.
3. **Works in SAP.** It fills in the invoice, and the order too when the flow has one, and checks the message SAP shows after each important step.
4. **Collects the paperwork.** Some flows need the invoice PDF. Sapilot waits for it in Outlook, then joins it with the other documents.
5. **Closes the ticket.** It writes the document numbers back to ServiceNow.

TEST mode follows the same path and stops before the first step that would create a document. The whole window is green in TEST mode. In REAL mode it’s blue and violet, so you can tell them apart from across the desk. The <kbd>Pause</kbd> key stops the run at once.

It can also work on its own. A person switches this on and confirms it once. From then on, Sapilot starts a ticket when nobody is using the computer, after a short warning on screen. It’s always off when the app opens.

**Before it writes.** One card shows the ticket and the main effects.

<p>
  <img src="assets/sapilot-v3/confirm.webp" width="100%" alt="Confirmation card for a REAL run, with the ticket number, the list of effects in SAP, Outlook and ServiceNow, and the Start and Cancel buttons">
</p>

**After it runs.** The log shows how long steps took, marks the slow ones and keeps the message SAP returned.

<p>
  <img src="assets/sapilot-v3/log.webp" width="100%" alt="Log of a finished run. Step 29 is marked as slow, and step 56 shows the message SAP returned when the invoice was saved.">
</p>

## Under the hood

| Part | How it works |
| --- | --- |
| **SAP** | Works in the SAP window through Win32, stays pinned to one session and reads the status bar. A message it doesn’t recognise never counts as proof that a document was saved. |
| **ServiceNow** | Talks to a separate Edge window over the Chrome DevTools Protocol. The operator signs in there as usual. |
| **Documents** | Reads Excel forms, runs OCR, finds the invoice email in Outlook and builds the PDF. |
| **Billing flows** | Four flows, 300 steps in total, for orders, invoices and credit notes. |
| **New flows** | Records a process once, then proposes the steps for a person to review. |
| **Interface** | WPF, in Romanian and English. It scales from a wide screen down to a 380 × 155 strip that sits next to SAP, and has built-in support for screen readers and Windows contrast themes. |
| **Data** | SQLite on the operator’s own computer. |
| **Release** | A single `.exe`, built on GitHub Actions after 4,870 automated tests pass. |

**Built with** C#, .NET 10, WPF, Win32, SQLite and Tesseract. The Windows version went from its first commit to 3.0.1 in 32 days.

## Who does what

I wrote the first version, **Robot SAP**, from scratch in Excel VBA. For the Windows version, AI coding agents write most of the code. I know what the app has to get right because this is my own job.

| I decide | Agents do |
| --- | --- |
| What the app may do, and when it has to stop | Write the code and the tests |
| Which failures to simulate | Look for the cause and propose a fix |
| What counts as proof that an invoice was saved | Review each other’s work |
| What gets released | Prepare the release and its notes |

The rules that matter are written down. The project has 20 architecture decision records, so an agent that starts today knows what was decided and why.

## About the numbers

- The invoice and error counts come from daily use at work. The speed is my estimate. I haven’t timed it formally.
- The 2,000+ hours cover **all** my billing, tracking and reconciliation tools. Sapilot is one of them.
- People still handle the exceptions.
- The source code and the operational records are private. The screens show demo data, with internal names removed.

---

I’m open to remote roles across the EU and to hybrid work in finance automation or internal tools. [Read my CV](https://iulianpetcu.pages.dev/resume/Iulian-Petcu-CV-EN.pdf) or [email me](mailto:petcuiulian@icloud.com).

If you copy the same data between systems every week, [tell me about it](mailto:petcuiulian@icloud.com).
