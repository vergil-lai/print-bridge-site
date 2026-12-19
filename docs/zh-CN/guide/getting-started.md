---
description: PrintBridge 快速开始指南，从安装本机 Agent、配置打印机和白名单，到安装 SDK 并发送第一单打印任务。
---

# 如何在浏览器中静默打印 PDF

安装本机 Agent 并允许业务页面的 Origin 后，调用 `print-bridge-sdk` 就能将 PDF 提交到默认打印机，无需打开浏览器打印对话框。也可以先用[在线示例](../demo.md)测试连接。

## 网页打印、SDK 静默打印和远程任务怎么选？

| 业务场景 | 打印方式 | 如何触发 |
| --- | --- | --- |
| 用户需要预览页面、手动选择打印机 | `window.print()` | 浏览器打开打印对话框，由用户确认。 |
| 收银结账后打印小票，或仓库扫码后打印面单 | [PrintBridge JavaScript SDK](./sdk.md) | 网页通过 WebSocket 向已安装的 Agent 发送任务，Agent 直接提交到指定打印机，无需弹窗。 |
| 门店关闭业务页面后仍需自动打印新订单 | [PrintBridge 远程任务](./remote-tasks.md) | Agent 通过 HTTP 定时向业务服务器拉取任务，执行打印并上报状态。 |

下文演示 JavaScript SDK 接入流程。正在使用 C-Lodop 或 QZ Tray 的系统，可先查看[迁移常见问题](../faq.md)，评估现有模板需要哪些调整。

### 工作方式

```text
Web 页面 / 远程业务服务器
  |
  | WebSocket 下发任务，或 HTTP 轮询远程任务
  v
PrintBridge
  |
  | 校验来源、下载文件、转换格式、进入串行队列
  v
系统打印队列
  |
  v
打印机驱动与打印机
```

## 1. 下载并启动 PrintBridge

在[下载页面](../download.md)选择适合当前系统的 Desktop 安装包。Linux 无桌面主机应选择 Headless deb/rpm，并按[部署与配置](./deployment.md)完成 CLI 和 systemd 配置。

首次运行后，PrintBridge 会常驻在用户电脑上，并启动本机服务：

```text
ws://127.0.0.1:17890/ws
```

同机 Web 页面通常连接 `127.0.0.1`。如果要从局域网其他设备连接这台电脑上的 Agent，需要使用这台电脑的局域网 IP，并配置 IP 白名单。

可以通过 CLI 检查 Agent 状态和运行环境：

```bash
print-bridge status
print-bridge doctor
```

## 2. 选择默认打印机和纸张

在 PrintBridge 设置界面完成：

1. 选择默认打印机。
2. 选择或填写默认纸张。
3. 确认本机服务端口，默认是 `17890`。

打印任务也可以单独指定 `printerName` 和 `paper`。如果任务未指定，Agent 会使用默认配置。

## 3. 添加业务系统 Origin

把业务系统的 Origin 加入网站白名单，例如：

```text
https://erp.example.com
http://localhost:5173
```

Origin 必须精确匹配浏览器 WebSocket 握手中携带的来源，包括协议、域名和端口。

## 4. 安装 SDK

```bash
pnpm add print-bridge-sdk
```

也可以使用 npm 或 yarn：

```bash
npm install print-bridge-sdk
```

```bash
yarn add print-bridge-sdk
```

## 5. 发送第一单打印

以下代码会向默认打印机提交一份 [A4 示例 PDF](https://printbridge.vergil.page/demo/printbridge-a4-sample.pdf)。运行前请先确认纸张和打印机。

```ts
import { PrintBridgeClient } from 'print-bridge-sdk';

const client = new PrintBridgeClient({
  ip: '127.0.0.1',
  port: 17890,
});

await client.connect();

await client.print({
  type: 'pdf',
  fileUrl: 'https://printbridge.vergil.page/demo/printbridge-a4-sample.pdf',
  copies: 1,
});
```

`print()` 返回 `queued` 只表示本机 Agent 已接收任务。后续下载、转换、打印和失败状态需要通过事件监听。

## 下一步

- 阅读 [SDK 接入](./sdk.md)
- 阅读 [部署与配置](./deployment.md)
- 阅读 [安全边界](./security.md)
