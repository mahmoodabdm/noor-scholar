import { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://noor-scholar.vercel.app';
  return [
    { url: `${baseUrl}/`, lastModified: new Date('2026-12-16'), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/blog`, lastModified: new Date('2026-12-13'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog/how-to-find-peer-reviewed-articles-for-free`, lastModified: new Date('2026-12-13'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-write-a-research-proposal`, lastModified: new Date('2026-12-13'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-write-an-annotated-bibliography`, lastModified: new Date('2026-12-12'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-write-a-research-paper`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-paraphrase-without-plagiarizing`, lastModified: new Date('2026-12-10'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-write-an-abstract-for-a-research-paper`, lastModified: new Date('2026-12-10'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-find-research-papers-for-free`, lastModified: new Date('2026-12-08'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-avoid-plagiarism`, lastModified: new Date('2026-11-28'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/mla-vs-apa-vs-chicago`, lastModified: new Date('2026-11-13'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-write-a-literature-review`, lastModified: new Date('2026-12-09'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-cite-research-paper-apa`, lastModified: new Date('2026-11-05'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/how-to-read-research-paper`, lastModified: new Date('2026-11-02'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog/best-google-scholar-alternatives`, lastModified: new Date('2026-11-30'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tools/plagiarism-checker`, lastModified: new Date('2026-12-10'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tools/summarizer`, lastModified: new Date('2026-12-10'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tools/citation-generator`, lastModified: new Date('2026-12-10'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tools/paraphraser`, lastModified: new Date('2026-12-10'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date('2026-12-10'), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: new Date('2026-12-10'), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: new Date('2026-12-10'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date('2026-12-10'), changeFrequency: 'yearly', priority: 0.3 },
  ];
}
