---
title: 下载 QuickEFI
description: 下载 QuickEFI 客户端（Windows、macOS、Linux），查看系统要求与安装步骤。
---

# 下载 QuickEFI

QuickEFI 是免费的离线 OpenCore 引导配置工具。桌面端安装包由 GitHub Actions 从源码构建，不包含任何 macOS 安装镜像。

## 稳定版

正式版本发布在 GitHub Releases，选择对应平台的压缩包：

| 平台 | 架构 | 文件 | 下载 |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [下载](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal（Intel / Apple Silicon） | `QuickEFI-macOS-universal.zip` | [下载](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [下载](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> 直链指向最新正式版；若返回 404，请到 [Releases](https://github.com/QuickEFI/QuickEFI/releases) 手动选择对应版本。

## 测试版（Beta）

每次推送到主分支都会重建 `beta` Release，包含最新功能，可能不稳定。遇到问题时请先切回稳定版确认。

[下载 Beta 构建](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## 系统要求

- **Windows**：Windows 10 1809 及以上或 Windows 11，x64。
- **macOS**：macOS 10.15 Catalina 及以上，Intel 与 Apple Silicon 均可。
- **Linux**：x64 桌面环境，需要 GTK 3 运行库（多数发行版已预装）。
- 生成 EFI、下载镜像与写入 U 盘时需要额外的磁盘空间。

::: info 平台差异
Windows 上的功能验证最完整；macOS 与 Linux 可以完成配置与生成，但分区操作和 USB 端口扫描尚未做全量实机验证。需要处理 ESP、写盘或本机 USB 扫描时，建议使用 Windows。
:::

## 安装

### Windows

1. 解压 `QuickEFI-Windows-x64.zip`。
2. 运行 `quickefi.exe`。首次启动若出现 SmartScreen 提示，选择「更多信息 → 仍要运行」。

### macOS

1. 解压 `QuickEFI-macOS-universal.zip`，把 `QuickEFI.app` 拖入「应用程序」。
2. 首次打开若被 Gatekeeper 拦截，右键应用选择「打开」，或在「系统设置 → 隐私与安全性」中允许。

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## 下载后确认

- 文件名应与上表一致，压缩包内不应出现额外的可执行文件。
- Release 页面会列出该版本的提交与构建号，可与应用「关于」页显示的版本对照。
- 从第三方镜像获取的包，请以 GitHub Releases 的产物为准。

## 还需要 macOS 安装镜像？

QuickEFI 只生成 EFI，不提供 macOS 安装包。镜像直链、写盘指南与 DMG/ISO/CDR 转换见[镜像资源](https://efires.opkg.cn/downloads)。

想自行编译或审查代码，见[源码构建](/reference/build)。
