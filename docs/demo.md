---
description: Try PrintBridge in the browser with Vue and print-bridge-sdk. Select a local printer and paper size, then print PDF, JPG, HTML, or DOCX samples.
---

# Try Silent Printing with PDF, Images and HTML

This page connects directly to the PrintBridge Agent running on your computer. It does not upload your printer list, selected paper, file URLs, or activity log to the website server.

## Before you start

1. [Download and start PrintBridge Agent](/download).
2. If you trust this page, add its origin to the Agent allowlist. The production origin is `https://printbridge.vergil.page`.
3. Click **Connect Agent** below.
4. Select a printer and one of its supported paper sizes.
5. Keep the built-in sample URL or enter your own public HTTP/HTTPS file URL.
6. Click the matching print button and follow the job in the activity log.

::: warning Local access required
The Demo cannot connect if the Agent is stopped, port `17890` is unavailable, or this website Origin is not allowed by the Agent.
:::

<ClientOnly>
  <PrintDemo />
</ClientOnly>
