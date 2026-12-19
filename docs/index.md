---
title: PrintBridge - Open Source Silent Printing for Web Apps
titleTemplate: false
layout: home
heroCarousel: true
description: PrintBridge is an open-source local print agent for Windows, macOS and Linux. Print PDFs, HTML, Office files, receipts and labels silently from JavaScript.
head:
    - [meta, { name: google-site-verification, content: "Pi2rbog_71UK2Es09H29fTDPadNJ8x10QibPxcepLvo" }]
    - [meta, { name: msvalidate.01, content: "D5F2343D6E40478CF693FA625A5B15A8" }]

hero:
    name: "PrintBridge"
    text: "Print documents, receipts and labels from your web app"
    tagline: PrintBridge is an open-source print agent for Windows, macOS and Linux. Trusted web apps use its JavaScript SDK to print silently without opening a print dialog.
    actions:
        - theme: brand
          text: Download PrintBridge
          link: /download
        - theme: alt
          text: View Live Demo
          link: /demo

features:
    - title: Print from a browser
      details: Connect your ERP, WMS or POS app to the local Agent over WebSocket with print-bridge-sdk. Choose a printer, paper size and copy count for each job.
      link: /guide/getting-started
      linkText: Print your first PDF
    - title: Poll for remote jobs
      details: Let your server create jobs and a store or warehouse Agent fetch files and report status. No one needs to keep a browser open.
      link: /guide/remote-tasks
      linkText: Explore the polling API
    - title: Desktop or headless
      details: Use Desktop on workstations or run Headless under systemd on a dedicated Linux print host. Both share a CLI. Install one edition per machine.
      link: /guide/deployment
      linkText: Choose a deployment
---

## What can PrintBridge print?

| Use case | Formats | Requirements |
| --- | --- | --- |
| Orders, shipping labels and reports | PDF, PNG, JPEG | A configured system printer and driver. Enable CUPS on Linux. |
| Web pages and templates | HTML URLs, inline HTML | The Agent uses a browser to render a PDF. Pages and resources must be public HTTP(S) URLs. |
| Office documents | DOCX, XLSX, PPTX | Microsoft Office, WPS or LibreOffice on Windows. LibreOffice on macOS and Linux. |
| Receipts and warehouse labels | ESC/POS, TSPL, ZPL, EPL, PCL | Your app generates raw commands in a language the printer supports. |

[JavaScript examples](./guide/sdk.md) · [Check runtime requirements](./guide/deployment.md)

## What should I check before integrating?

- **Installation and access.** [Install the Agent](./download.md) on a computer that can reach the printer. For browser printing, add only trusted origins to the [allowlist](./guide/security.md).
- **Job status.** `queued` means the Agent accepted the job. `submitted` and remote `success` confirm submission to the system queue. Neither confirms physical output.
- **Licensing and hosting.** PrintBridge is free, open source and licensed under Apache-2.0. You can deploy it on your own equipment. [Source and license on GitHub](https://github.com/vergil-lai/print-bridge)

See the [FAQ](./faq.md) for integration, product selection and troubleshooting.
