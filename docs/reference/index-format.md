# 资源源与索引格式

主题、镜像与 OCLP 自定义源都通过偏好设置 →「资源源」中的 URL 获取。格式统一为 JSON，`schema` 当前为 `1`。每一项都可以在应用内直接「测试」连接与格式。

## 通用规则

- 索引必须是 UTF-8 编码的 JSON 对象；
- 顶层 `schema` 为 `1`；
- 下载地址支持 `https://`；需要 GitHub 加速时可配置加速前缀；
- 带 `sha256` 的条目会在下载后校验，校验失败不会安装；
- 数组字段允许多个下载地址时，按顺序回退。

## 主题索引

```json
{
  "schema": 1,
  "updated": "2026-11-30T00:00:00Z",
  "themes": [
    {
      "id": "vendor.dark",
      "name": "Dark",
      "author": "vendor",
      "version": "1.0.0",
      "description": "深色引导主题",
      "preview": "https://example.com/dark.png",
      "download": "https://example.com/dark.zip",
      "mirrors": ["https://mirror.example.com/dark.zip"],
      "sha256": "<sha256>",
      "size": 1234567,
      "variant": "Vendor\\Dark",
      "tags": ["dark"]
    }
  ]
}
```

| 字段 | 必需 | 说明 |
| --- | --- | --- |
| `id` | 是 | 唯一标识 |
| `name` | 是 | 显示名称 |
| `author` | 否 | 作者 |
| `version` | 否 | 版本号 |
| `description` | 否 | 简介 |
| `preview` | 否 | 预览图地址 |
| `download` | 是 | 主题 zip 下载地址 |
| `mirrors` | 否 | 备用下载地址 |
| `sha256` | 否 | 文件校验值 |
| `size` | 否 | 文件大小（字节） |
| `variant` | 是 | 写入 `PickerVariant` 的值，通常为 `Vendor\Name` |
| `tags` | 否 | 分类标签 |

主题 zip 解压后需包含 `Resources/Image/<Vendor>/<Name>/*.icns`（也接受 `.png`），可选 `Resources/Font`、`Resources/Audio`、`Resources/Label`。

## 镜像索引

```json
{
  "schema": 1,
  "images": [
    {
      "id": "macos-sonoma-14.7",
      "name": "macOS Sonoma 14.7",
      "type": "dmg",
      "version": "14.7",
      "size": 734003200,
      "sha256": "<sha256>",
      "urls": ["https://example.com/sonoma.dmg"],
      "notes": "完整安装镜像"
    }
  ]
}
```

| 字段 | 必需 | 说明 |
| --- | --- | --- |
| `id` | 是 | 唯一标识 |
| `name` | 是 | 显示名称 |
| `type` | 是 | `dmg` / `iso` / `rdr` / `cdr` |
| `version` | 否 | 版本号 |
| `size` | 否 | 文件大小（字节） |
| `sha256` | 否 | 文件校验值 |
| `urls` | 是 | 下载地址数组，支持多个回退 |
| `notes` | 否 | 备注 |

## OCLP 自定义索引

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

也接受 `oclp` / `items` 数组，以及 `url` / `downloadUrl` 字段；条目会与 GitHub 发布列表一起显示。

## 校验与调试

1. 在偏好设置中填入 URL；
2. 点击「测试」，确认连接与 JSON 格式正确；
3. 检查 `schema` 是否为 `1`，必需字段是否齐全；
4. 本地可以用任意 JSON 校验工具检查语法；
5. 下载后如果 `sha256` 不匹配，先更换镜像地址，再考虑更新索引。

::: tip 自建索引
把 JSON 放在任意 HTTPS 静态服务器即可。主题 zip 与镜像文件可以放在同一域名下；跨域下载通常不受限制，但需要服务器允许直接访问。
:::
