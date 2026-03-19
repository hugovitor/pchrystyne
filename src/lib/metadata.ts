import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export function buildMetadata(title: string, description?: string): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const fullDescription = description ?? siteConfig.description;

  return {
    title: fullTitle,
    description: fullDescription,
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
    },
  };
}
