import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PORTAL_JOIN_URL } from "@/lib/data/constants";
import { onchainDescription, onchainServices, onchainSkills } from "@/lib/data/onchain";
import { clientsPreviousWorks } from "@/lib/narrative/clients";
import { canonicalUrl, graph, jsonLd, SITE_ORIGIN, webPageNode, X_HANDLE } from "@/lib/seo";
import styles from "./onchain.module.css";

const title = "Onchain Development";
const url = canonicalUrl("/onchain");
const shareImage = "/images/venture/og/hire-dao-2026.webp";

export const metadata: Metadata = {
  title,
  description: onchainDescription,
  alternates: { canonical: url },
  openGraph: {
    title: `${title} | RaidGuild`, description: onchainDescription, url,
    type: "website", siteName: "RaidGuild",
    images: [{ url: shareImage, width: 1731, height: 909, alt: "RaidGuild — Venture Beyond" }],
  },
  twitter: {
    title: `${title} | RaidGuild`, description: onchainDescription,
    card: "summary_large_image", site: X_HANDLE, images: [shareImage],
  },
};

const structuredData = graph(
  webPageNode("/onchain", title, onchainDescription),
  ...onchainServices.map((service, index) => ({
    "@type": "Service",
    "@id": `${url}#service-${index + 1}`,
    name: service.title,
    description: service.description,
    url: `${url}#services`,
    provider: { "@id": `${SITE_ORIGIN}/#organization` },
  })),
);

// Keep approved current-main project descriptions rather than importing the
// source carousel's financial outcomes or adding testimonials.
const projects = clientsPreviousWorks.works.filter((project) =>
  ["brightid", "hypercerts", "pocket"].includes(project.id),
);

export default function OnchainPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <a className={styles.skipLink} href="#onchain-content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" aria-label="RaidGuild homepage">
            <Image src="/images/logo-RG-scroll-100.svg" alt="RaidGuild" width={200} height={53} />
          </Link>
          <nav aria-label="Onchain navigation" className={styles.navigation}>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#case-studies">Our work</a>
            <Link href="/#project-inquiry">Hire us</Link>
            <a href={PORTAL_JOIN_URL}>Join</a>
          </nav>
        </div>
      </header>

      <main id="onchain-content">
        <section id="about" className={`${styles.container} ${styles.hero}`} aria-labelledby="onchain-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>The RaidGuild onchain practice</p>
            <h1 id="onchain-title">Building Web3<br />one raid at a time</h1>
            <p className={styles.lead}>Smart contracts, dApps, DAO tooling, and public goods, built for real impact.</p>
            <p>One senior team builds the smart contracts and dApp frontend together.</p>
            <Image className={styles.divider} src="/images/home-divider.svg" alt="" width={300} height={36} />
            <div className={styles.actions}>
              <Link className={styles.primaryButton} href="/#project-inquiry">Hire us</Link>
              <a className={styles.secondaryButton} href="#case-studies">View our work</a>
            </div>
          </div>
          <Image className={styles.heroArt} src="/images/home-image-1-c.webp" alt="An illustrated traveler with a staff overlooking a city" width={632} height={632} sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </section>

        <section id="services" className={`${styles.container} ${styles.section}`} aria-labelledby="services-title">
          <div className={styles.servicesIntro}>
            <div>
              <p className={styles.eyebrow}>Our services</p>
              <h2 id="services-title">Arsenal of expertise</h2>
              <p>Five service lines. One team assembled per project.</p>
              <Image className={styles.sectionArt} src="/images/services-image-1-bw.webp" alt="" width={632} height={843} sizes="(min-width: 1024px) 35vw, 80vw" />
            </div>
            <div className={styles.aiCallout}>
              <h2>Looking for AI solutions?</h2>
              <p>We place AI engineers inside your team to build and run practical AI workflows.</p>
              <Link className={styles.primaryButton} href="/services/ai-workflows">Explore AI workflows</Link>
              <a className={styles.textLink} href="https://ai.raidguild.org/">Visit the AI practice ↗</a>
            </div>
          </div>
          <div className={styles.services}>
            {onchainServices.map((service) => (
              <article key={service.title} className={styles.service}>
                <Image src={service.icon} alt="" width={96} height={96} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <div className={styles.skillBanner} aria-label="Onchain expertise">
          <ul>{onchainSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>

        <section id="case-studies" className={`${styles.container} ${styles.section}`} aria-labelledby="work-title">
          <div className={styles.workIntro}>
            <div>
              <p className={styles.eyebrow}>Our work</p>
              <h2 id="work-title">Completed quests</h2>
              <p>Smart contracts, onchain infrastructure, and the interfaces that make them useful.</p>
            </div>
            <Image className={styles.workArt} src="/images/portfolio-image-1-bw.webp" alt="" width={632} height={843} sizes="(min-width: 1024px) 30vw, 60vw" />
          </div>
          <div className={styles.projects}>
            {projects.map((project) => (
              <article key={project.id} className={styles.project}>
                <div className={styles.projectLogo}>
                  <Image src={project.button} alt="" width={228} height={88} />
                </div>
                <div className={styles.projectBody}>
                  <h3>{project.name.text}</h3>
                  <p>{project.description?.text}</p>
                  <a href={project.link.href}>{project.link.label.text} ↗</a>
                </div>
              </article>
            ))}
          </div>
          <Link className={styles.textLink} href="/#case-studies">Explore more RaidGuild work →</Link>
        </section>

        <section id="hire-us" className={styles.hire} aria-labelledby="hire-title">
          <div className={styles.container}>
            <h2 id="hire-title">Build with the Guild</h2>
            <p>Share your project requirements with our team.</p>
            <Link className={styles.lightButton} href="/#project-inquiry">Discuss your project</Link>
          </div>
        </section>

        <section id="our-story" className={`${styles.container} ${styles.story}`} aria-labelledby="story-title">
          <div>
            <p className={styles.eyebrow}>Since 2019</p>
            <h2 id="story-title">Our story</h2>
            <p>From rebels to builders of the sovereign internet, RaidGuild was born in the fires of decentralization to slay Moloch and create tools and systems that return power to the people.</p>
            <Link className={styles.textLink} href="/community">Meet the RaidGuild community →</Link>
            <h3>Join the Guild</h3>
            <a className={styles.primaryButton} href={PORTAL_JOIN_URL}>Join through Portal</a>
          </div>
          <Image className={styles.storyArt} src="/images/story-image-1-bw.webp" alt="" width={632} height={843} sizes="(min-width: 1024px) 45vw, 90vw" />
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <Link href="/" aria-label="RaidGuild homepage"><Image src="/images/logo-RG-scroll-100.svg" alt="RaidGuild" width={200} height={53} /></Link>
          <p>A builder-owned collective.</p>
          <Link href="/#project-inquiry">Start a conversation →</Link>
        </div>
      </footer>
    </div>
  );
}
