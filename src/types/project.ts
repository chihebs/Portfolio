export type ProjectCategory =
  | "Branding"
  | "Motion Design"
  | "Video Editing"
  | "UI/UX"
  | "Graphic Design";

export interface Project {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  video_url: string | null;
  category: ProjectCategory | string | null;
  created_at: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Branding",
  "Motion Design",
  "Video Editing",
  "UI/UX",
  "Graphic Design",
];
