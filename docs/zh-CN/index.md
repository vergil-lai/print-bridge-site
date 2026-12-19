---
title: PrintBridge - 开源跨平台 Web 静默打印解决方案
titleTemplate: false
layout: home
heroCarousel: true
description: PrintBridge 是开源的本地打印代理。ERP、WMS 和收银系统可通过 JavaScript SDK 静默打印 PDF、HTML、Office 文档、小票和标签，支持 Windows、macOS 和 Linux。

hero:
    name: "PrintBridge"
    text: "让 Web 应用直接打印单据、小票和标签"
    tagline: PrintBridge 是适用于 Windows、macOS 和 Linux 的开源本地打印代理。受信任的网页可通过 JavaScript SDK 静默打印，无需逐单确认打印对话框。
    actions:
        - theme: brand
          text: 下载 PrintBridge
          link: /zh-CN/download
        - theme: alt
          text: 查看在线示例
          link: /zh-CN/demo

features:
    - title: 网页直接打印
      details: 用户在 ERP、WMS 或收银系统中操作时，print-bridge-sdk 通过 WebSocket 连接本机 Agent。可指定打印机、纸张和份数。
      link: /zh-CN/guide/getting-started
      linkText: 打印第一份 PDF
    - title: 远程任务轮询
      details: 业务服务器生成任务，门店或仓库的 Agent 主动拉取文件并回报状态。适合没有人操作浏览器的工位。
      link: /zh-CN/guide/remote-tasks
      linkText: 查看任务接口
    - title: 桌面与无桌面部署
      details: 普通工位使用 Desktop。Linux 专用打印主机可用 systemd 管理 Headless 服务。两种版本共用 CLI，同一台机器只能安装其中一种。
      link: /zh-CN/guide/deployment
      linkText: 选择部署方式
---

## PrintBridge 可以打印哪些内容？

| 业务场景 | 格式 | 运行条件 |
| --- | --- | --- |
| 订单、面单、报表 | PDF、PNG、JPEG | 本机配置打印机和驱动，Linux 需启用 CUPS |
| 网页和模板 | HTML 网址、内联 HTML | Agent 用浏览器渲染为 PDF，页面和资源须可通过公网 HTTP(S) 访问 |
| 办公文档 | DOCX、XLSX、PPTX | Windows 使用 Microsoft Office、WPS 或 LibreOffice，macOS 和 Linux 使用 LibreOffice |
| 收银小票、仓库标签 | ESC/POS、TSPL、ZPL、EPL、PCL | 业务系统生成原始指令，打印机须支持对应指令集 |

[查看 JavaScript 调用示例](./guide/sdk.md) · [检查运行环境](./guide/deployment.md)

## 接入前需要确认什么？

- **安装与权限**　在能访问打印机的电脑上[安装 Agent](./download.md)。通过浏览器打印时，只将可信页面的 Origin 加入[白名单](./guide/security.md)。
- **打印结果**　`queued` 表示 Agent 已接收任务。`submitted` 和远程任务的 `success` 表示已提交系统打印队列，无法据此确认实际出纸。
- **许可与部署**　PrintBridge 免费开源，采用 Apache-2.0 许可证，可部署在企业自己的设备上。[查看 GitHub 源码与许可](https://github.com/vergil-lai/print-bridge)

还有接入、选型或故障排查问题？请查看[常见问题](./faq.md)。
