export type Catalog = {
  tracks: {
    id: string;
    title: string;
    icon: string;
    focus: string;
    skills: string[];
    projects: { title: string; brief: string; milestones: string[] }[];
  }[];
  durations: (4 | 8 | 12)[];
  levels: string[];
  phases: [string, string][];
};
