/** A manually curated project from the supplied resume. */
export interface Project {
  id: number | string;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  visibility: string;
  category: string;
  fork: boolean;
  featured?: boolean;
  source?: "manual";
}
