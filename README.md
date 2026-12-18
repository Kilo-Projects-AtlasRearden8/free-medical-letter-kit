# Free Medical Letter Kit

Free printable letter templates for common healthcare paperwork: medical records requests, medical bill disputes, insurance appeals, and appointment accommodation requests. Fill in the blanks, print from your browser, and mail or fax. No subscription, no account, education only.

Created by **Asdale Dynamics, LLC** — plain-English tools for everyday admin.

## Who this is for

Patients and caregivers who need to send formal healthcare letters but don't want to start from a blank page or pay an advocate $50-$200 per letter. If you've ever stared at a blank screen wondering what to write, where to send it, or how to word it, this kit is for you.

## What's included

| Template | Use it when |
|---|---|
| [Medical Records Request](templates/medical-records-request.html) | You need your full medical records from a hospital, clinic, or doctor's office under HIPAA |
| [Medical Bill Dispute](templates/bill-dispute.html) | You believe a medical bill is wrong and want an itemized statement or correction |
| [Insurance Appeal](templates/insurance-appeal.html) | Your health insurer denied a claim and you want them to review it |
| [Appointment Accommodation Request](templates/appointment-accommodation.html) | You need an accommodation at a medical appointment, such as extra time or an interpreter |

## Usage

Open any template in your browser, fill in the blanks, then print:

```bash
# Open a template in your default browser
# macOS:
open templates/medical-records-request.html

# Linux:
xdg-open templates/medical-records-request.html

# Windows:
start templates/medical-records-request.html
```

Or, if you downloaded the folder as a ZIP, just double-click any HTML file in the `templates/` folder.

```bash
# Fill in every blank line with your details, then print
# File > Print (or Ctrl+P / Cmd+P)
```

Each template includes step-by-step mailing instructions at the bottom. Send by certified mail with return receipt requested where possible, and keep a copy for your records.

## Project structure

- `index.html` — kit landing page with links to all four templates
- `templates/` — the four printable letter templates
- `css/print.css` — print-ready styles for all templates
- `test/templates.test.js` — automated tests run with `npm test`
- `LICENSE` — MIT license

## Testing

Run the offline test suite:

```bash
npm test
```

All tests run locally with no network or secrets required.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

## Disclaimer

Education only. These templates are not legal advice and do not create an attorney-client relationship. Healthcare, billing, and insurance rules vary by state and plan. Asdale Dynamics, LLC is not responsible for outcomes from using these templates.
