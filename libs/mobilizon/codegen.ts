import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "https://mobilizon.fr/api",
  documents: "src/**/*.graphql",
  generates: {
    "src/generated/operations.ts": {
      plugins: ["typescript-operations", "typed-document-node"],
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        defaultScalarType: "unknown",
        scalars: { UUID: "string", DateTime: "string", Point: "string", Timezone: "string" },
      },
    },
  },
};

export default config;
