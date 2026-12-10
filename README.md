# nano-async-pipe

> Typed, zero-dependency TypeScript helper library for async pipe (df2e29).

## Overview

A strongly-typed, tree-shakeable collection of `async-pipe` helpers (`v1.5.7`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@hunterboyd92/nano-async-pipe";

const batches = chunk(["amber", "quartz", "vertex"], 2);
const cleaned = compact(["amber", null, "quartz", undefined]);
const tags = unique(["amber", "amber", "vertex"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT © 2026 hunterboyd92
