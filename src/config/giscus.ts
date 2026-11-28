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
  // Requires https://github.com/apps/giscus installed on mattshen/mattshen.github.io
  categoryId: "DIC_kwDOBRbWhs4DMKx2",
  mapping: "pathname",
  strict: "0",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "bottom",
  lang: "en",
  lightTheme: "light",
  darkTheme: "dark",
};
