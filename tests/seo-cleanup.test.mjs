import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("AI entry points link directly to the canonical host", () => {
  for (const path of ["src/lib/data/venture.ts", "src/app/onchain/page.tsx", "src/app/services/ai-workflows/page.tsx", "src/components/FrontDoor.tsx", "src/components/ServicesSection.tsx", "public/llms.txt"]) {
    const source = readFileSync(path, "utf8");
    assert.doesNotMatch(source, /https:\/\/(?:www\.)?raidguild\.ai/);
    assert.match(source, /https:\/\/ai\.raidguild\.org\//);
  }
});
test("Sasquatch attribution remains without the unreachable link", () => {
  const source = readFileSync("src/lib/data/members.ts", "utf8");
  assert.doesNotMatch(source, /boucherbox\.xyz/);
  assert.match(source, /name: "Sasquatch",\s+title: "BizDev",\s+imagePath: "\/images\/member-sasquatch\.png"/);
});
test("the shared Organization retains its identity and includes AI Solutions", () => {
  const source = readFileSync("src/lib/seo.ts", "utf8");
  assert.match(source, /sameAs: \[[^\]]*"https:\/\/ai\.raidguild\.org\/"/);
  assert.match(source, /const ORGANIZATION_ID = `\$\{SITE_ORIGIN\}\/#organization`/);
});
