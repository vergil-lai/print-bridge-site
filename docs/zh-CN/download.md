---
aside: false
titleTemplate: false
description: 下载 PrintBridge，支持 Windows、macOS 和 Linux 安装包，用于企业 Web 应用本机静默打印和远程打印任务部署。
---

<script setup>
import DownloadOptions from '../.vitepress/theme/components/DownloadOptions.vue'
</script>

# 下载 PrintBridge（Windows、macOS 和 Linux）

Windows、macOS 和 Linux 桌面工位选择 **Desktop**，无图形界面的 Linux 打印服务器选择 **Linux Headless**。安装后可[试打一份 PDF](./guide/getting-started.md)，或[配置订单自动打印](./guide/remote-tasks.md)。

<DownloadOptions />

## 使用包管理器安装

### WinGet（Windows）

在 PowerShell 中运行以下命令，安装最新桌面版：

```powershell
winget install --id Vergil.PrintBridge --exact
```

### PowerShell（Windows）

在 PowerShell 中运行以下命令，下载、校验并安装最新的 x64 版本：

```powershell
irm https://printbridge.vergil.page/install.ps1 | iex
```

### Homebrew（macOS）

```bash
brew tap vergil-lai/tap
brew install --cask printbridge
```

### APT（Debian/Ubuntu）

首次安装时添加 PrintBridge 软件源和签名公钥：

```bash
sudo install -d -m 0755 /etc/apt/keyrings

curl -fsSL \
  https://printbridge.vergil.page/apt/printbridge-archive-keyring.gpg \
  | sudo tee /etc/apt/keyrings/printbridge.gpg >/dev/null

sudo tee /etc/apt/sources.list.d/printbridge.sources >/dev/null <<'EOF'
Types: deb
URIs: https://printbridge.vergil.page/apt
Suites: stable
Components: main
Signed-By: /etc/apt/keyrings/printbridge.gpg
EOF

sudo apt update
```

安装桌面版：

```bash
sudo apt install print-bridge
```

无桌面环境请选择 Headless 服务端版本：

```bash
sudo apt install print-bridge-server
```

仓库签名公钥指纹为 `7D9F6986BAD473CE95B1FDA55B1B363C885CD16D`。

### RPM/DNF（Fedora/RHEL/Rocky Linux/AlmaLinux）

首次安装时添加 PrintBridge 软件源：

```bash
curl -fsSL https://printbridge.vergil.page/rpm/printbridge.repo \
  | sudo tee /etc/yum.repos.d/printbridge.repo >/dev/null

sudo dnf makecache
```

安装桌面版：

```bash
sudo dnf install print-bridge
```

无桌面环境请选择 Headless 服务端版本：

```bash
sudo dnf install print-bridge-server
```

首次刷新仓库时，DNF 会要求确认导入 PrintBridge GPG 公钥。公钥指纹同样为 `7D9F6986BAD473CE95B1FDA55B1B363C885CD16D`。

## 如何选择

- **Desktop 桌面版**：适合 Windows、macOS 和带桌面环境的 Linux 工作站，提供设置界面和托盘常驻。
- **Linux Headless**：适合服务器、树莓派、工控机和专用打印主机，没有 GUI，通过 `print-bridge` CLI 配置和诊断。

Desktop 和 Headless 都安装名为 `print-bridge` 的命令，但属于互斥产品，不能在同一台机器上同时安装。Headless deb/rpm 安装后会自动创建 `printbridge` 系统用户并启用 systemd system service。

需要详细部署步骤时，请阅读[部署与配置](./guide/deployment.md)。
