---
description: PrintBridge 常见问题，涵盖免费与商用、浏览器静默打印、Vue 和 React 接入、标签指令、内网部署、白名单及任务状态。
---

# Web 静默打印常见问题

## PrintBridge 免费吗？能用于商业项目吗？

PrintBridge 免费开源，项目采用 Apache-2.0 许可证。商用或分发前请核对[仓库中的许可与第三方声明](https://github.com/vergil-lai/print-bridge#license)。Windows 安装包包含的 SumatraPDF 有独立许可。

## 能不安装客户端就静默打印吗？

使用 PrintBridge 需要在能访问打印机的电脑上安装 Agent。网页通过 WebSocket 连接 Agent，后者直接向系统队列提交任务，因此无需逐单确认浏览器打印对话框。先[下载安装](./download.md)，再用[在线示例](./demo.md)测试。

## Vue 或 React 如何打印第一份 PDF？

在浏览器端安装 `print-bridge-sdk`，配置业务系统的 Origin 和默认打印机，调用 `connect()` 后再调用 `print()`。组件卸载时断开连接。[快速开始](./guide/getting-started.md)提供完整的 A4 示例。

## 如何选择打印机、纸张和打印份数？

文件任务可指定 `printerName`、`paper` 和 `copies`。省略打印机和纸张时使用 Agent 默认配置。用[在线示例](./demo.md)检查系统返回的打印机名称和纸张选项。

## 可以打印热敏小票和条码标签吗？

可以。由业务系统生成 ESC/POS、ZPL 或 TSPL 等设备指令，编码成 Base64 后通过 [SDK](./guide/sdk.md) 以 `raw` 类型提交。可指定打印机，纸张和份数由指令控制。先确认设备支持对应指令集。

## 已在使用 C-Lodop 或 QZ Tray，能直接替换吗？

迁移需要改接 PrintBridge SDK。已有 PDF、图片或原始指令的系统可先选一类订单试打。依赖专用排版或套打接口时，先确认能否在业务端生成等效文件，再核对纸张、偏移量与任务状态。

## 能在内网运行吗？文件会传到 PrintBridge 官网吗？

网页可直接连接内网的 Agent。文件任务由 Agent 从指定地址下载，无需把业务文件上传到官网。远程任务会访问你配置的业务服务器。HTML 渲染有额外限制，页面和资源只能使用公网 HTTP(S) 地址。详见[部署要求](./guide/deployment.md)。

## 如何在 Linux 上无人值守打印？

安装 Linux Headless 和 CUPS，通过 CLI 配置打印机与[远程任务轮询](./guide/remote-tasks.md)。Agent 由 systemd 管理，可在没有浏览器页面常驻的情况下拉取任务。

## 为什么在线示例提示连接失败？

确认 Agent 正在运行，检查默认端口 `17890`、IP 白名单和当前页面的 Origin。新版官网的 Origin 是 `https://printbridge.vergil.page`，不带路径。旧域名的授权不会自动转移。仅在信任该页面时添加，详见[安全配置](./guide/security.md)。

## 打印成功是否代表已经出纸？

`queued` 表示 Agent 已接收任务。`submitted` 或远程上报的 `success` 表示已提交到系统打印队列。要确认实际出纸，还需检查打印机、驱动和系统队列。
