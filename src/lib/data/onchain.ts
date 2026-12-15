// Selective content migration from codex/onchain-solutions at
// 594744cfad7f85a1eedc8f464db4340863b52e46. Keep this practice's visible
// services and structured data together. Artwork is byte-identical to main.
export const onchainDescription =
  "Smart contracts, dApps, DAO tooling, and public goods, built by RaidGuild’s onchain development practice.";

export const onchainServices = [
  {
    title: "Full-Stack Development",
    description: "Our software developers and smart contract engineers build everything from dApps to Discord bots. If it powers the decentralized Web, we build it.",
    icon: "/images/services-wizard-1.svg",
  },
  {
    title: "AI Solutions & Automation",
    description: "RaidGuild AI embeds builders and operators into your stack to design, ship, and maintain practical AI workflows.",
    icon: "/images/icon-8bit-sorcerer.svg",
  },
  {
    title: "Product & System Design",
    description: "We build intuitive user experiences and workflow-optimized dApps. Making Web3 accessible, from DAO tooling to token systems.",
    icon: "/images/services-archer-2.svg",
  },
  {
    title: "Marketing & Content Strategy",
    description: "We create engaging content and growth strategies with lasting impact to help Web3 projects educate, inform, and activate their communities.",
    icon: "/images/services-scribe-3.svg",
  },
  {
    title: "DAO Consulting & Governance",
    description: "We've built foundational Web3 tooling. We design DAOs, governance frameworks, and tokenomic models that help communities coordinate.",
    icon: "/images/services-alchemist-4.svg",
  },
] as const;

// A static, readable selection of the source's expertise banner, with the
// auditing offering removed. No scrolling animation or client JS is required.
export const onchainSkills = [
  "Smart Contract Engineering", "Full-Stack dApp Development", "Token Systems",
  "DevOps & Infrastructure", "Hardhat & Testing", "UX/UI Design",
  "DAO Architecture", "Governance Frameworks",
] as const;
