import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "https://mobilizon.fr/api",
  documents: "src/lib/**/*.graphql",
  generates: {
    "src/lib/generated/operations.ts": {
      plugins: ["typescript-operations", "typed-document-node"],
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        defaultScalarType: "unknown",
        scalars: { UUID: "string", DateTime: "string", Point: "string" },
        documentNodeImport: "@apollo/client/core#TypedDocumentNode",
      },
    },
  },
};

export default config;
