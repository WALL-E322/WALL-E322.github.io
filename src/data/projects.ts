import { projects } from "./site";
import type { Dict } from "@/i18n/en";
import type { Project } from "@/components/ProjectGrid";

// Join language-independent project facts with the translated text.
export const localizedProjects = (t: Dict): Project[] => projects.map((p) => ({ ...p, ...t.projects.items[p.slug] }));
