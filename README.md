# 岳医生科普｜微博开放平台应用页

“岳医生科普”微博开放平台网页应用的公开说明站点。页面用于应用审核与安全域名绑定，包含：

- 应用用途与使用边界
- OAuth 授权和人工复核发布流程
- 数据范围与隐私说明
- 面向本机授权工具的 OAuth 回调中转页

网站不保存 App Secret、access token 或 OAuth 授权码。敏感凭据只保存在运营者本人设备的系统钥匙串中。

## 本地运行

```bash
npm install
npm run dev
npm test
```

## GitHub Pages 静态构建

```bash
GITHUB_PAGES=true \
NEXT_PUBLIC_BASE_PATH=/weibo-app \
NEXT_PUBLIC_SITE_URL=https://wenchangyue.github.io/weibo-app/ \
npx next build
```

静态产物位于 `out/`。
