# FDE 实战工作台 · 内容更新源

这个仓库只做一件事：给桌面版「FDE 实战工作台」提供内容更新清单。

工作台会按**不定时**的方式（随机 90–240 分钟）来这里拉一次 `manifest.json`，发现新的内容包就问你要不要应用。**改这个仓库＝更新所有在用的工作台**，不用重新打包发版。

## 工作台里填的地址

```
https://raw.githubusercontent.com/ldm267663-arch/fde-workbench-updates/main/manifest.json
```

## 怎么加内容

1. 复制一份 `pack-YYYY.MM.DD.json`，改成新日期；
2. 往 `glossary` 里加词条（字段：`g` 分组、`a` 术语、`f` 英文、`d` 解释）；
   `videos` 里加片单（字段：`mod` 模块 coze/dify/python/api、`t` 标题、`u` 链接、`d` 说明、`s` 来源、`tag` 视频/文档）；
3. 跑 `node make-manifest.js`，它会自动把最新那份 pack 塞进 `manifest.json`；
4. 提交推送。

```bash
git add -A && git commit -m "content: 2026.12.05" && git push
```

## 注意

- 术语按 `a`（名字）去重，同名不会被重复添加；片单按 URL 去重。
- 内容包的 `version` 变了才会提示更新，`version` 不变就不会打扰用户，所以每次改内容都要改 `version`。
- `raw.githubusercontent.com` 有约 5 分钟缓存，推完不用等太久；如果想让更新更快，可以换 jsDelivr，但它缓存 12 小时，反而更慢。
- 只放公开内容，别往这里写密钥、客户名、内部数据。