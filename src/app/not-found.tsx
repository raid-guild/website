import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | RaidGuild" },
  description: "This page could not be found. Explore RaidGuild’s services or return to the homepage.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <main style={{ maxWidth: "48rem", margin: "6rem auto", padding: "2rem" }}>
      <h1>Page not found</h1>
      <p>This page could not be found.</p>
      <p><Link href="/">Back to RaidGuild</Link></p>
    </main>
  );
}
