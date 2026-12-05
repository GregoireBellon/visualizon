import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanRichText } from "../src/lib/content.ts";

test("rich text keeps authored formatting and destinations without active markup", () => {
  const html = cleanRichText(
    '<h2>Programme</h2><p><strong>Talk</strong> <a href="https://example.org/talk">Details</a></p><script>alert(1)</script><p onclick="alert(1)">Text</p><a href="javascript:alert(1)">Unsafe</a>',
  );
  assert.ok(html.includes("<h2>Programme</h2>"));
  assert.ok(html.includes("<strong>Talk</strong>"));
  assert.ok(html.includes('href="https://example.org/talk"'));
  assert.ok(!html.includes("script"));
  assert.ok(!html.includes("onclick"));
  assert.ok(!html.includes("javascript:"));
});
