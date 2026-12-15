"use client";

import { usePathname } from "next/navigation";

// Next renders this component into the initial HTML and updates it on client
// navigation. Keeping the choice here preserves static rendering of the pages.
export default function SharedEntitySchema({ shared, practice }: { shared: string; practice: string }) {
  const pathname = usePathname();
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pathname === "/onchain" ? practice : shared }} />;
}
