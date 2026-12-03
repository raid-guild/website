import type { Metadata } from "next";
import Link from "next/link";
import { canonicalUrl, graph, jsonLd, organizationNode, ROBOTS, webPageNode, websiteNode, X_HANDLE } from "@/lib/seo";
import styles from "./page.module.css";

const path = "/services/ai-workflows";
const title = "AI Workflows for Businesses | RaidGuild";
const description = "Explore AI Bootstrap for hands-on team learning and Custom AI Engineering for scoped integrations and business workflows with human review.";
const image = "/images/venture/og/hire-dao-2026.png";
export const metadata: Metadata = {
  title: { absolute: title }, description, robots: ROBOTS,
  alternates: { canonical: canonicalUrl(path) },
  openGraph: { title, description, type: "website", siteName: "RaidGuild", url: canonicalUrl(path), images: [{ url: image, alt: "RaidGuild builders and AI companions at work" }] },
  twitter: { card: "summary_large_image", site: X_HANDLE, title, description, images: [image] },
};

export default function AiWorkflowsPage() {
  const data = graph(organizationNode, websiteNode, webPageNode(path, title, description), {
    "@type": "Service", "@id": `${canonicalUrl(path)}#service`, name: "AI workflows for businesses", description,
    provider: { "@id": organizationNode["@id"] }, url: canonicalUrl(path),
  });
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      <nav aria-label="Breadcrumb"><Link href="/">RaidGuild</Link> / AI workflows</nav>
      <h1>AI workflows for businesses</h1>
      <p>RaidGuild helps teams use AI in everyday work and builds custom workflows when the job needs engineering. Start with hands-on guidance for your team, or bring us a defined workflow that needs to connect with your existing systems.</p>
      <section id="ai-bootstrap" aria-labelledby="bootstrap-title">
        <h2 id="bootstrap-title">AI Bootstrap</h2>
        <p>For business owners and teams who want practical help getting started. Work through everyday tasks, learn useful prompts and workflow patterns, and develop review habits your team can keep using.</p>
        <p>The program starts with a readiness conversation and a working session, followed by practice, check-ins and handoff guidance. Discuss the current program details with the team before booking.</p>
        <p><a href="https://raidguild.ai/offerings">Explore the AI Bootstrap program</a></p>
      </section>
      <section id="custom-ai-engineering" aria-labelledby="engineering-title">
        <h2 id="engineering-title">Custom AI Engineering</h2>
        <p>For teams that need integrations, internal tools or AI-assisted processes built around a specific technical need. We start from the work your team does, the systems it touches and the decisions that need a person&apos;s review.</p>
        <h3>Start with a scoped workflow</h3>
        <p>Bring the task you want to improve, the tools involved and the constraints your team works within. Possible starting points include repeated information transfers between systems or recurring reports prepared for human review. Feasibility depends on the available interfaces, permissions and data.</p>
        <h3>Agree on delivery responsibilities</h3>
        <p>The project proposal should define what will be built, how it will be checked, which actions need approval and who handles deployment and handover. Include data access, credential handling and failure behavior in that conversation. Ongoing maintenance and support require a separate agreement.</p>
        <p><Link href="/#project-inquiry">Discuss a custom AI workflow</Link></p>
      </section>
      <section aria-labelledby="questions-title">
        <h2 id="questions-title">Before you start</h2>
        <h3>Do we need Bootstrap before engineering?</h3>
        <p>Choose Bootstrap if your team needs guided practice and help identifying useful workflows. If you already have a defined technical need, bring it to a scoping conversation.</p>
        <h3>Can we keep using our existing tools?</h3>
        <p>We begin with the systems you use today. What can be connected depends on their interfaces, permissions and data requirements; those constraints need to be checked before implementation is agreed.</p>
        <h3>How do we keep human review?</h3>
        <p>Identify the actions that need approval and include them in the technical scope and acceptance checks. AI can make mistakes; a workflow should not be treated as an independent security audit or a compliance guarantee.</p>
        <h3>What does it cost?</h3>
        <p>Share your goal and budget so the team can assess fit and propose a scope. The work, integrations and support requirements determine the estimate.</p>
      </section>
      <footer><p>Not sure which route fits? <Link href="/#project-inquiry">Tell us about the task and the tools involved.</Link> Please do not include passwords, API keys or sensitive records.</p></footer>
    </main>
  );
}
