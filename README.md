# Visualizon

To run this application:

```bash
pnpm install
pnpm dev
```

After changing a query in `apps/visualizon-front/src/lib`, generate its types and
Apollo documents from the `mobilizon.fr` schema:

```bash
pnpm --filter visualizon-front codegen
```
