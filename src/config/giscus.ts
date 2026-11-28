export interface GiscusConfig {
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: string;
  strict: string;
  reactionsEnabled: string;
  emitMetadata: string;
  inputPosition: string;
  lang: string;
  lightTheme: string;
  darkTheme: string;
}

export const GISCUS_CONFIG: GiscusConfig = {
  repo: "mattshen/mattshen.github.io",
  repoId: "MDEwOlJlcG9zaXRvcnk4NTM4Mjc5MA==",
  category: "Announcements",
  // Fill in after enabling GitHub Discussions on mattshen/mattshen.github.io
  // and installing https://github.com/apps/giscus (copy ID from https://giscus.app/)
  categoryId: "",
  mapping: "pathname",
  strict: "0",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "bottom",
  lang: "en",
  lightTheme: "light",
  darkTheme: "dark",
};
