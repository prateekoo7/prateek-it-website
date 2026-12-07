export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  liveUrl?: string;
}

/**
 * Selected work entries.
 * Keep empty until real client projects are approved for publication.
 * The "Selected work" section on the home page renders automatically once entries are added here.
 */
export const projects: ProjectItem[] = [];
