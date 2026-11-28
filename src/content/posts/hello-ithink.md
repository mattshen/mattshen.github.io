---
title: "Hello I think: Astro + Expressive Code + Mermaid 架构笔记"
author: "Matt Shen"
pubDatetime: 2026-11-28T11:30:00Z
featured: true
draft: false
tags:
  - astro
  - architecture
  - mermaid
description: "新博客 I think 的技术栈验证：多语言代码高亮（Expressive Code）、原生 Mermaid 图表渲染、明暗主题同步与自动化部署流程。"
---

欢迎来到 **I think**。这个站点从早期的 Hexo 静态构建迁移到了基于 **Astro + AstroPaper** 的现代技术写作工作流，专注于两件写技术文章时最重要的事：**多语言源代码展示**与**直接内联渲染 Mermaid 架构图**。

> [!TIP]
> 右上角可以随时切换 Light / Dark 主题——代码块高亮、Mermaid 图表配色与整站样式会同步切换。

## 为什么选择这套架构

在技术写作中，纯文本往往不够表达并发模型、请求链路或状态机转换。新架构将内容管线拆分为构建期与客户端两层：

```mermaid
flowchart LR
    MD["Markdown / MDX<br/>源码与技术笔记"] --> Remark["remarkMermaid<br/>提取 mermaid 代码块"]
    MD --> EC["Expressive Code<br/>Shiki 多语言高亮"]
    Remark --> Static["Astro 静态构建<br/>+ Pagefind 全文索引"]
    EC --> Static
    Static --> Actions["GitHub Actions<br/>withastro/action"]
    Actions --> Pages["GitHub Pages<br/>www.mattshen.com"]
    Pages --> Browser["客户端懒加载 Mermaid<br/>按 data-theme 动态渲染 SVG"]
```

核心能力一览：

| 能力           | 实现方案                    | 特点                                       |
| -------------- | --------------------------- | ------------------------------------------ |
| 多语言代码高亮 | `astro-expressive-code`     | 文件名标题栏、行号、Diff、行高亮、一键复制 |
| 图表渲染       | `remarkMermaid` + `mermaid` | 原生 ` ```mermaid ` 语法，无头浏览器零依赖 |
| 全文检索       | `pagefind`                  | 构建期生成分片静态索引，支持中英文检索     |
| 评论系统       | `Giscus`                    | 基于 GitHub Discussions，自动同步明暗主题  |

## 多语言源代码展示（Expressive Code）

下面演示几种常见工程语言的代码块效果，包括文件名框、行高亮以及 Diff 标记。

### TypeScript：行高亮与文件名框

```ts title="src/worker.ts" {4-6}
export interface JobPayload {
  id: string;
  retries: number;
}

export async function processJob(payload: JobPayload): Promise<boolean> {
  if (payload.retries > 3) {
    return false;
  }
  return payload.id.trim().length > 0;
}
```

### Go：并发控制与 Context 超时

```go title="main.go"
package main

import (
	"context"
	"fmt"
	"time"
)

func fetchWithTimeout(ctx context.Context, url string) error {
	ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
	defer cancel()

	select {
	case <-time.After(150 * time.Millisecond):
		fmt.Printf("fetched %s\n", url)
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}
```

### Rust：零拷贝缓存结构示例

```rust title="cache.rs"
use std::collections::HashMap;

pub struct MemoryCache<V> {
    entries: HashMap<String, V>,
}

impl<V> MemoryCache<V> {
    pub fn new() -> Self {
        Self { entries: HashMap::new() }
    }

    pub fn get(&self, key: &str) -> Option<&V> {
        self.entries.get(key)
    }
}
```

### Python & SQL：数据处理与查询

```python title="analyze.py"
from dataclasses import dataclass

@dataclass(frozen=True)
class MetricPoint:
    service: str
    p99_ms: float

def summarize(points: list[MetricPoint]) -> dict[str, float]:
    return {p.service: round(p.p99_ms, 2) for p in points}
```

```sql title="schema.sql"
CREATE TABLE article_metrics (
  slug TEXT PRIMARY KEY,
  views BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Bash & Diff 标记

```bash title="deploy.sh"
npm run lint && npm run format:check && npm run build
```

```ts title="src/cache-policy.ts" ins={3} del={2}
export const cacheControl = {
  maxAge: 60,
  maxAge: 300,
  staleWhileRevalidate: 86400,
};
```

## 原生 Mermaid 时序图渲染

在 Markdown 中直接书写 ` ```mermaid ` 时序图（Sequence Diagram），用来描述 Cache-Aside 读取链路：

```mermaid
sequenceDiagram
    autonumber
    actor Client as Client
    participant API as API Gateway
    participant Cache as Redis Cache
    participant DB as PostgreSQL

    Client->>API: GET /posts/hello-ithink
    API->>Cache: GET post:hello-ithink
    alt Cache Hit
        Cache-->>API: Return cached payload
    else Cache Miss
        Cache-->>API: nil
        API->>DB: SELECT * FROM posts WHERE slug = ?
        DB-->>API: Row data
        API->>Cache: SET post:hello-ithink EX 300
    end
    API-->>Client: 200 OK (JSON)
```

行内代码例如 `const theme = document.documentElement.dataset.theme` 仍然保持紧凑的行内样式，不会干扰独立代码块或 Mermaid 容器的排版。
