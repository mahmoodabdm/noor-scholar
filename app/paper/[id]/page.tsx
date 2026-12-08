import type { Metadata } from "next";
import { resolvePaper, authorLine } from "@/lib/openalex";

export const revalidate = 3600;

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PaperPage({ params }: { params: { id: string } }) {
  const paper = await resolvePaper(params.id);
  if (!paper) {
    return (
      <main style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
        <h1>Paper not found</h1>
        <a href="/trending">← Back to Trending</a>
      </main>
    );
  }

  const cover = `https://picsum.photos/seed/${paper.id}/1200/400`;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <a href="/trending" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 500 }}>
        ← Back to Trending
      </a>

      <div
        style={{
          marginTop: 16,
          borderRadius: 16,
          overflow: "hidden",
          background: "linear-gradient(135deg,#0f172a,#2563eb,#06b6d4)",
          color: "#fff",
        }}
      >
        <img
          src={cover}
          alt={paper.title}
          style={{ width: "100%", height: 220, objectFit: "cover", opacity: 0.85 }}
        />
        <div style={{ padding: 24 }}>
          <span
            style={{
              background: "#fbbf24",
              color: "#000",
              padding: "4px 12px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Research Paper
          </span>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginTop: 12, lineHeight: 1.3 }}>
            {paper.title}
          </h1>
          <p style={{ marginTop: 8, opacity: 0.9 }}>
            {authorLine(paper)} • {paper.year} • {paper.venue || "Journal"}
          </p>
          <p style={{ marginTop: 8 }}>
            📚 {paper.citations} citations • {paper.isOA ? "✅ Open Access" : "🔒 Publisher"} • DOI:{" "}
            {paper.doi || "N/A"}
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 16 }}>
        <div style={{ background: "#eff6ff", padding: 16, borderRadius: 12, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800 }}>{paper.citations}</div>
          <div style={{ fontSize: 12, color: "#666" }}>Citations</div>
        </div>
        <div style={{ background: "#f0fdf4", padding: 16, borderRadius: 12, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800 }}>{paper.year}</div>
          <div style={{ fontSize: 12, color: "#666" }}>Year</div>
        </div>
        <div style={{ background: "#fefce8", padding: 16, borderRadius: 12, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800 }}>{paper.isOA ? "Free" : "Paid"}</div>
          <div style={{ fontSize: 12, color: "#666" }}>Access</div>
        </div>
      </div>

      <h2 style={{ marginTop: 30, fontSize: 20, fontWeight: 700 }}>📄 Abstract</h2>
      <p style={{ lineHeight: 1.8, background: "#f9fafb", padding: 20, borderRadius: 12, color: "#1f2937" }}>
        {paper.abstract || "No abstract available for this publication."}
      </p>

      <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12 }}>
        <a
          href={paper.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "12px 24px",
            background: "#0f172a",
            color: "#fff",
            borderRadius: 20,
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          View Original Paper →
        </a>

        {paper.oaUrl && (
          <a
            href={paper.oaUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "12px 24px",
              background: "#16a34a",
              color: "#fff",
              borderRadius: 20,
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Free PDF
          </a>
        )}

        <a
          href="/tools/citation-generator"
          style={{
            padding: "12px 24px",
            background: "#2563eb",
            color: "#fff",
            borderRadius: 20,
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Cite This Paper
        </a>
      </div>
    </main>
  );
}
