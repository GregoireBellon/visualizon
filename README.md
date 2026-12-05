# Visualizon

To run this application:

```bash
pnpm install
pnpm dev
```

After changing a query in `libs/mobilizon/src`, generate its types and
Apollo documents from the `mobilizon.fr` schema:

```bash
pnpm --filter @libs/mobilizon codegen
```
