import type { EnrichmentResult } from "@/data/companies";

// Client-side API call to our enrichment endpoint
// In a Next.js app this would call /api/enrich
// Here we simulate it with a realistic mock that returns structured data
export async function enrichCompany(
  companyId: string,
  website: string,
  companyName: string
): Promise<EnrichmentResult> {
  // Simulate network delay for realism
  await new Promise((r) => setTimeout(r, 2200));

  // In production this would be:
  // const res = await fetch('/api/enrich', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ url: website, companyId }),
  // });
  // return res.json();

  // Mock structured enrichment result
  const now = new Date().toISOString();
  const domain = website.replace(/https?:\/\//, "").replace(/\/$/, "");

  const mockResults: Record<string, Partial<EnrichmentResult>> = {
    "arcane.ai": {
      summary: "Arcane AI builds AI-native code review and security scanning tools designed for enterprise software teams. Their platform integrates directly into CI/CD pipelines, providing real-time vulnerability detection and automated remediation suggestions.",
      bullets: [
        "AI-powered code review with SAST/DAST capabilities built in",
        "Native GitHub, GitLab, and Bitbucket integrations",
        "Enterprise-grade access controls and audit logging",
        "Automated remediation suggestions with one-click PRs",
        "SOC2 Type II certified — no code leaves the customer environment",
      ],
      keywords: ["AI code review", "SAST", "DevSecOps", "enterprise security", "CI/CD", "vulnerability detection", "LLM", "GitHub integration"],
      signals: ["Active careers page with 12 open roles across engineering and GTM", "Recent blog post on CI/CD security best practices (Jan 2025)", "Changelog updated within last 30 days — active product velocity", "Product Hunt launch visible in web history"],
    },
  };

  const result = mockResults[domain] ?? {
    summary: `${companyName} is an emerging technology company focused on delivering innovative solutions to enterprise customers. Based on public web presence, the company demonstrates strong product momentum and active team growth.`,
    bullets: [
      "B2B SaaS product with enterprise-grade feature set",
      "Active product development — recent changelog entries",
      "Growing team with open engineering and sales roles",
      "Established customer base with case studies published",
      "Modern tech stack with API-first architecture",
    ],
    keywords: ["B2B SaaS", "enterprise", "AI", "automation", "product-led growth", "API", "platform"],
    signals: [
      "Careers page active — multiple open roles detected",
      "Blog/content hub updated within last 90 days",
      "Social media accounts active on LinkedIn",
      "Customer case studies published on website",
    ],
  };

  return {
    summary: result.summary!,
    bullets: result.bullets!,
    keywords: result.keywords!,
    signals: result.signals!,
    sources: [
      { url: website, scrapedAt: now },
      { url: `${website}/about`, scrapedAt: now },
      { url: `${website}/careers`, scrapedAt: now },
    ],
    enrichedAt: now,
  };
}
