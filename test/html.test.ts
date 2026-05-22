import { expect, test } from "bun:test";
import { escapeHtml } from "../src/shared/html";

test("escapeHtml encodes unsafe HTML characters", () => {
  expect(escapeHtml(`<script>"&'</script>`)).toBe("&lt;script&gt;&quot;&amp;&#39;&lt;/script&gt;");
});
