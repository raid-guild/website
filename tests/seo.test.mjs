import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { INDEXABLE, PUBLIC_ROUTES, ROBOTS, SITE_ORIGIN, canonicalUrl, faqNode, graph, jsonLd, organizationNode, serviceNodes, webPageNode, websiteNode } from "../src/lib/seo.ts";
import sitemap from "../src/app/sitemap.ts";
import { forAudience } from "../src/lib/narrative/public.ts";
import { clientsFaq, clientsHero, clientsMeta, clientsServiceGallery } from "../src/lib/narrative/clients.ts";
import { plainText } from "../src/lib/narrative/inline.ts";

// SEO / AEO handoff (November 10): canonical origin, indexing gate, structured data.
describe("seo", () => {
  test("FAQ schema uses every active visible question and answer", () => {
    const items = forAudience(clientsFaq, false).items;
    const schema = faqNode("/", items);
    assert.equal(schema["@type"], "FAQPage");
    assert.equal(schema.mainEntity.length, items.length);
    items.forEach((item, index) => {
      assert.equal(schema.mainEntity[index].name, plainText(item.question.text).replace(/\s+/g, " ").trim());
      assert.equal(schema.mainEntity[index].acceptedAnswer.text, plainText(item.answer.text).replace(/\s+/g, " ").trim());
    });
    const changed = faqNode("/", [{ question: { text: "**Changed** question" }, answer: { text: "New answer </script>" } }]);
    assert.equal(changed.mainEntity[0].name, "Changed question");
    assert.doesNotMatch(jsonLd(changed), /<\/script>/);
  });
  test("canonical URLs name the public domain, never a review host", () => {
    assert.equal(SITE_ORIGIN, "https://www.raidguild.org");
    assert.deepEqual(PUBLIC_ROUTES.map(canonicalUrl), ["https://www.raidguild.org/", "https://www.raidguild.org/community", "https://www.raidguild.org/services/ai-workflows", "https://www.raidguild.org/onchain"]);
  });

  test("builds are noindex unless they are the canonical production deployment", () => {
    // The test environment has no RAIDGUILD_INDEXING and no Vercel production variables.
    assert.equal(INDEXABLE, false);
    assert.deepEqual(ROBOTS, { index: false, follow: true });
    assert.deepEqual(sitemap(), [], "no sitemap entries while pages are noindex");
  });

  test("Service markup is the services gallery as shown", () => {
    const cards = forAudience(clientsServiceGallery, false).cards;
    const services = serviceNodes("/", cards);
    assert.equal(services.length, 6);
    assert.deepEqual(services.map((s) => s.name), ["Full-stack development", "Smart contracts, onchain systems", "Applied AI and automation", "Product and system design", "Marketing and content strategy", "DAO consulting and governance"]);
    services.forEach((service, i) => {
      assert.equal(service.description, cards[i].body.text.replace(/\*\*/g, ""));
      assert.equal(service.provider["@id"], organizationNode["@id"]);
    });
  });

  test("Organization preserves its identity and the approved facts and contact point", () => {
    assert.equal(organizationNode["@id"], "https://www.raidguild.org/#organization");
    assert.deepEqual(organizationNode.alternateName, ["Raid Guild", "RaidGuild DAO"]);
    assert.equal(organizationNode.foundingDate, "2019");
    assert.deepEqual(organizationNode.sameAs, ["https://x.com/RaidGuild", "https://www.linkedin.com/company/raid-guild", "https://github.com/raid-guild", "https://handbook.raidguild.org", "https://ai.raidguild.org/"]);
    assert.deepEqual(organizationNode.knowsAbout, ["Smart contract development", "Web3 development", "DAO development", "dApp development", "Web3 product design", "Applied AI"]);
    assert.deepEqual(organizationNode.contactPoint, { "@type": "ContactPoint", contactType: "sales", url: "https://www.raidguild.org/#project-inquiry" });
    assert.equal(websiteNode.publisher["@id"], organizationNode["@id"]);
    assert.equal(webPageNode("/", "t", "d").about["@id"], organizationNode["@id"]);
    assert.equal(organizationNode.logo.url, "https://www.raidguild.org/images/raidguild-logo.svg");
    const all = JSON.stringify(graph(organizationNode, websiteNode, webPageNode("/", "t", "d"), ...serviceNodes("/", forAudience(clientsServiceGallery, false).cards)));
    assert.doesNotMatch(all, /"(aggregateRating|review|priceRange|telephone|address|employee|offers)"\s*:/, "no invented business facts");
    assert.doesNotMatch(all, /TODO|placeholder/i);
  });

  test("approved identity and gaming answer survive public filtering with stable editorial ids", () => {
    const definition = "RaidGuild is a builder-owned collective of web3 and AI developers, designers, and strategists that builds products for protocols, DAOs, and startups.";
    assert.equal(organizationNode.description, "RaidGuild is a builder-owned web3 and applied-AI development collective (a DAO since 2019), not a gaming guild. Small senior teams build smart contracts, dApps, DAOs, and AI products for protocols, DAOs, and startups.");
    assert.equal(forAudience(clientsHero, false).dek.text, `${definition} It formed in 2019 out of the MetaCartel network and is run as a DAO.`);
    assert.equal(clientsHero.dek.id, "clients.hero.dek");
    const items = forAudience(clientsFaq, false).items;
    assert.equal(items[0].question.id, "clients.faq.items.0.question");
    const gaming = items.find(item => item.question.text === "Is RaidGuild a gaming guild?");
    assert.equal(gaming.alwaysVisible, true);
    assert.equal(gaming.answer.text, "No. RaidGuild is a builder-owned web3 and applied-AI software development collective, formed in 2019 out of the MetaCartel network and run as a DAO.");
    assert.equal(items.length, 9, "seven existing FAQs plus agency and audits");
    assert.match(items.find(item => item.question.text === "How is RaidGuild different from a traditional web3 agency?").answer.text, /dedicated senior team/);
    assert.equal(items.find(item => item.question.text === "Do you do smart contract audits?").answer.text, "No. We build and test smart contracts; independent third-party security audits are separate.");
    assert.ok(!items.some(item => /who owns the code|how quickly can we start/i.test(item.question.text)), "held ownership/start-time FAQ is absent");
    assert.equal(clientsMeta.description.text, organizationNode.description);
    assert.ok(readFileSync("public/llms.txt", "utf8").includes(`> ${organizationNode.description}\n`));
  });

  test("production indexing includes only canonical public routes", () => {
    const script = 'import sitemap from "./src/app/sitemap.ts"; import { ROBOTS } from "./src/lib/seo.ts"; console.log(JSON.stringify({ robots: ROBOTS, sitemap: sitemap() }));';
    const check = (vars) => JSON.parse(execFileSync(process.execPath, ["--import", "./tests/register-typescript.mjs", "--input-type=module", "-e", script], { encoding: "utf8", env: { ...process.env, RAIDGUILD_INDEXING: "", VERCEL_ENV: "", VERCEL_PROJECT_PRODUCTION_URL: "", ...vars } }));
    for (const vars of [{ RAIDGUILD_INDEXING: "on" }, { VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "www.raidguild.org" }]) {
      const result = check(vars);
      assert.equal(result.robots.index, true);
      assert.deepEqual(result.sitemap.map(entry => entry.url), PUBLIC_ROUTES.map(canonicalUrl));
      result.sitemap.forEach(entry => assert.deepEqual(Object.keys(entry), ["url"], "omit unsupported dates and obsolete priority/frequency"));
    }
    assert.deepEqual(check({ VERCEL_ENV: "preview", VERCEL_PROJECT_PRODUCTION_URL: "www.raidguild.org" }).sitemap, []);
    assert.deepEqual(check({ VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "review.example.com" }).sitemap, []);
  });

  test("JSON-LD cannot close its script element", () => {
    assert.equal(jsonLd({ a: "</script><b>" }), '{"a":"\\u003c/script>\\u003cb>"}');
  });
});
