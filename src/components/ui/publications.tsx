import { ArrowUpRight } from "lucide-react";

const papers = [
  {
    project: "IdeaSearch-QC",
    topic: { en: "Quantum state preparation", cn: "量子态制备" },
    title:
      "Scalable quantum state preparation via large-language-model-driven discovery",
    journal: "Physical Review D 114(11), 116030 (2026)",
    doi: "10.1103/4plf-yz7x",
    arxiv: "2505.06347",
    repo: "IdeaSearch-QC",
  },
  {
    project: "IdeaSearchFitter",
    topic: { en: "Symbolic regression", cn: "符号回归" },
    title: "Iterated agent for symbolic regression",
    journal: "Communications in Theoretical Physics 78(12), 125802 (2026)",
    doi: "10.1088/1572-9494/aea105",
    arxiv: "2510.08317",
    repo: "IdeaSearch-fit",
  },
];

export function Publications({ lang }: { lang: string }) {
  const locale = lang === "cn" ? "cn" : "en";
  return (
    <section
      id="publications"
      aria-labelledby="publications-title"
      className="mx-auto mt-14 max-w-5xl scroll-mt-24"
    >
      <h2
        id="publications-title"
        className="mb-5 text-center text-xl font-semibold"
      >
        {locale === "cn" ? "已发表论文" : "Publications"}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {papers.map((paper) => (
          <article
            key={paper.doi}
            className="flex flex-col gap-3 rounded-2xl border border-foreground/10 bg-background/70 p-6 text-foreground shadow-sm backdrop-blur-md"
          >
            <p className="text-sm font-medium text-cyan-800 dark:text-cyan-200">
              {paper.project} · {paper.topic[locale]}
            </p>
            <h3 lang="en" className="text-lg font-semibold leading-snug">
              <a
                href={`https://doi.org/${paper.doi}`}
                className="underline-offset-4 hover:underline"
              >
                {paper.title}
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-1 inline size-4"
                />
              </a>
            </h3>
            <p lang="en" className="text-sm text-foreground/80">
              {paper.journal}
            </p>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm font-medium underline underline-offset-4">
              <a href={`https://arxiv.org/abs/${paper.arxiv}`}>
                arXiv:{paper.arxiv}
              </a>
              <a href={`https://github.com/IdeaSearch/${paper.repo}`}>
                {locale === "cn" ? "源代码" : "Code"}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
