import type { Metadata } from "next";
import Link from "next/link";
import { getTrending, getSpotlight, getHiddenGems, CATEGORIES, authorLine, clip, toHashtag } from "@/lib/openalex";

export const revalidate = 3600;

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function TrendingPage({ searchParams }: { searchParams: { cat?: string } }) {
  const slug = searchParams.cat || "all";
  const cat = CATEGORIES.find(c => c.slug === slug) || CATEGORIES[7];
  const [spotlight, trending, gems] = await Promise.all([getSpotlight(cat), getTrending(cat, 12), getHiddenGems(cat, 6)]);
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
      <h2>Trending Research</h2>
      <p style={{ color: "#64748b", fontSize: 14, marginTop: 6 }}>
        Most cited and trending papers. Click any paper to open it, read the abstract and generate a citation.
      </p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
        {CATEGORIES.map((c) => (
          <a key={c.slug} href={`/trending?cat=${c.slug}`} style={{ padding: "8px 14px", borderRadius: 20, background: c.slug === slug ? "#2563eb" : "#eef2ff", color: c.slug === slug ? "#fff" : "#1e293b", textDecoration: "none", fontWeight: 600 }}>
            {c.label}
          </a>
        ))}
      </div>

      {spotlight && (
        <section style={{ marginTop: 30, padding: 20, background: "#fef9c3", borderRadius: 12 }}>
          <span>⭐ Spotlight</span>
          <h2 style={{ marginTop: 8 }}>{spotlight.title}</h2>
          <p>{clip(spotlight.abstract, 220)}</p>
          <Link href={`/paper/${spotlight.id}`} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14, padding: "10px 18px", background: "#2563eb", color: "#fff", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            View Paper →
          </Link>
        </section>
      )}

      <h2 style={{ marginTop: 40 }}>Trending - {trending.length} papers</h2>
      {trending.length === 0 && <p style={{ background: "#fefc" }}>Still loading - OpenAlex budget may be resetting. Try again in 5 minutes.</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
        {trending.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12, display: "flex", flexDirection: "column" }}>
            <h3>
              <Link href={`/paper/${p.id}`} style={{ color: "#0f172a", textDecoration: "none" }}>
                {p.title}
              </Link>
            </h3>
            <p style={{ color: "#64748b", fontSize: 13 }}>{authorLine(p)} • {p.year} • {p.citations?.toLocaleString()} citations</p>
            <p style={{ flex: 1 }}>{clip(p.abstract, 220)}</p>
            <Link href={`/paper/${p.id}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, padding: "10px 16px", background: "#2563eb", color: "#fff", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              View Paper →
            </Link>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 40 }}>Hidden Gems</h2>
      <p style={{ color: "#64748b", fontSize: 14 }}>New and promising papers with low citations - great for finding a fresh topic.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16, marginTop: 12 }}>
        {gems.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12, display: "flex", flexDirection: "column" }}>
            <h3>
              <Link href={`/paper/${p.id}`} style={{ color: "#0f172a", textDecoration: "none" }}>
                {p.title}
              </Link>
            </h3>
            <p style={{ color: "#64748b", fontSize: 13 }}>{authorLine(p)} • {p.year}</p>
            <p style={{ flex: 1 }}>{clip(p.abstract, 220)}</p>
            <Link href={`/paper/${p.id}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14, padding: "10px 16px", background: "#059669", color: "#fff", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              View Paper →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
