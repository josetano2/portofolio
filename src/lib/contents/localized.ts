import type { Lang } from "../i18n";
import type { IProject } from "../models/model";
import {
  achievements,
  experiences,
  myself,
  projectContents,
} from "./project-contents";
import * as ja from "./project-contents.ja";
import { techStacks } from "./tech-stacks";

// Pages are prerendered, so a missing translation fails the build instead of shipping.
const translated = (table: Record<string, string>, key: string) => {
  if (!table[key]) throw new Error(`Missing Japanese text for "${key}"`);
  return table[key];
};

export const getProjects = (lang: Lang): Record<string, IProject> => {
  if (lang === "en") return projectContents;
  return Object.fromEntries(
    Object.entries(projectContents).map(([slug, project]) => [
      slug,
      {
        ...project,
        description: translated(ja.labels, project.description),
        explanation: translated(ja.explanations, slug),
      },
    ]),
  );
};

export const getProfile = (lang: Lang) => {
  if (lang === "en") return { myself, techStacks, achievements, experiences };
  const rename = <T extends { name: string }>(item: T) => ({
    ...item,
    name: translated(ja.labels, item.name),
  });
  return {
    myself: ja.myself,
    techStacks: techStacks.map((c) => ({
      ...c,
      title: translated(ja.labels, c.title),
    })),
    achievements: achievements.map(rename),
    experiences: experiences.map(rename),
  };
};
