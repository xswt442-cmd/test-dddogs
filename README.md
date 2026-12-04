# test-dddogs

Team Dogs 基准测试站点导航页，对应 [team-dogs.xswt.fyi](https://team-dogs.xswt.fyi)。

测试方式统一为把同一份 `task.md` 丢到工作区，让不同模型 / Agent 独立生成完整的 **Team Dogs** 电竞俱乐部官网，再部署到 `*.team-dogs.xswt.fyi`。

## 新增或更新站点

编辑 `src/data/sites.ts`，按模型厂商分组往对应列表里加一条记录即可：

```ts
{
  id: 'gmn4c',
  model: 'Gemini 4 Carbon',
  channel: 'gmn-pub',
  url: 'https://gmn4c.team-dogs.xswt.fyi',
  date: '2026-12-04',
}
```

## 本地运行

```sh
pnpm install
pnpm dev
pnpm build
```
