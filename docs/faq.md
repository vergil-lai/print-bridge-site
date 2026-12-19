---
description: Answers about PrintBridge licensing, browser printing, Vue and React integration, raw label commands, LAN deployment, connection failures and job status.
---

# Silent Web Printing FAQ

## Is PrintBridge free for commercial use?

PrintBridge is free and open source under Apache-2.0. Review the [license and third-party notices](https://github.com/vergil-lai/print-bridge#license) before commercial use or redistribution. SumatraPDF in the Windows package has its own license.

## Can I print silently without installing an agent?

PrintBridge requires an Agent on a computer that can access the printer. The browser connects over WebSocket, and the Agent submits jobs to the system queue without a browser print dialog. [Install the Agent](./download.md) and try the [live demo](./demo.md).

## How do I print a PDF from Vue or React?

Install `print-bridge-sdk` in your browser app. Configure the allowed origin and default printer, call `connect()`, then call `print()`. Disconnect when the component unmounts. The [quick start](./guide/getting-started.md) includes an A4 sample.

## How do I select the printer, paper and copy count?

For file jobs, set `printerName`, `paper` and `copies`. Omit the printer and paper to use the Agent defaults. The [live demo](./demo.md) lists the printer names and paper options reported by your system.

## Can I print thermal receipts and barcode labels?

Yes. Generate ESC/POS, ZPL or TSPL commands in your app, encode them as Base64 and submit a `raw` job through the [SDK](./guide/sdk.md). Select the printer by name and control paper and copies in the commands. Check which language the device supports first.

## Can I replace C-Lodop or QZ Tray directly?

Migration requires adapting your integration to the PrintBridge SDK. If your app already produces PDFs, images or printer commands, test one order type first. For proprietary layout or form APIs, check whether your app can generate equivalent files, then verify paper sizes, alignment and job status.

## Can I run on a LAN? Does the website receive my files?

Your app can connect directly to an Agent on the LAN. The Agent downloads files from the URLs you supply without uploading them to the PrintBridge website. Remote jobs use your configured server. HTML rendering only permits public HTTP(S) pages and resources. See [deployment requirements](./guide/deployment.md).

## How can I automate printing on Linux?

Install Linux Headless and CUPS. Configure a printer and [remote task polling](./guide/remote-tasks.md) through the CLI. The systemd service runs without an open browser tab.

## Why can’t the demo connect?

Check that the Agent is running, then verify the port (default `17890`), IP allowlist and page origin. The new site origin is `https://printbridge.vergil.page` with no path. Permission for the old domain does not transfer. Add the new origin only if you trust the page. See [security settings](./guide/security.md).

## Does a successful job mean the paper came out?

`queued` means the Agent accepted the job. `submitted` and remote `success` mean the system print queue received it. Check the queue, driver and printer to confirm physical output.
