/**
 * Replace the nullable fields only with details approved for public disclosure.
 * A missing journal, title or publication URL is deliberately not rendered.
 */
export interface ResearchWork {
  kind: "patent" | "paper";
  title: string | null;
  publicLabel: string;
  description: string;
  abstract: string | null;
  authors: string[];
  journal: string | null;
  publicationUrl: string | null;
  status: string;
  domain: string | null;
  applicationType: string | null;
}

export const research = {
  subtitle:
    "Patents and research publications — turning ideas into real-world impact.",
  statistics: [
    { value: 1, label: "Research Paper", icon: "paper" },
    { value: 1, label: "Patent Under Filing", icon: "patent" },
    { value: 2, label: "Research Works", icon: "research" },
  ],
  works: [
    {
      kind: "patent",
      title: null,
      publicLabel: "Patent application",
      description:
        "Invention details are kept private while the application is under filing.",
      abstract: null,
      authors: [],
      journal: null,
      publicationUrl: null,
      status: "Under Filing",
      domain: null,
      applicationType: null,
    },
    {
      kind: "paper",
      title: null,
      publicLabel: "Bone Science research",
      description:
        "Research in bone science, currently being prepared for publication.",
      abstract: null,
      authors: [],
      journal: null,
      publicationUrl: null,
      status: "Preparing for Publication",
      domain: "Bone Science",
      applicationType: null,
    },
  ] satisfies ResearchWork[],
} as const;
