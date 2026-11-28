let activeRenderId = 0;
let initialized = false;

function getMermaidTheme(): "dark" | "light" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function renderError(container: HTMLElement, message: string): void {
  const pre = document.createElement("pre");
  pre.className = "mermaid-error";
  pre.textContent = `Mermaid render error: ${message}`;
  container.replaceChildren(pre);
}

async function renderMermaidDiagrams(): Promise<void> {
  const containers = Array.from(
    document.querySelectorAll<HTMLElement>(".mermaid-diagram")
  );
  if (containers.length === 0) return;

  const theme = getMermaidTheme();
  const pending = containers.filter(
    el => el.dataset.mermaidRenderedTheme !== theme
  );
  if (pending.length === 0) return;

  const runId = ++activeRenderId;
  const { default: mermaid } = await import("mermaid");
  if (runId !== activeRenderId) return;

  mermaid.initialize({
    startOnLoad: false,
    theme: theme === "dark" ? "dark" : "default",
    securityLevel: "strict",
    fontFamily: "inherit",
  });

  for (let index = 0; index < pending.length; index += 1) {
    if (runId !== activeRenderId) return;

    const container = pending[index];
    const source = container.dataset.mermaidSource;
    if (!source) continue;

    const svgId = `mermaid-svg-${runId}-${index}`;
    try {
      const { svg, bindFunctions } = await mermaid.render(svgId, source);
      if (runId !== activeRenderId) return;

      container.innerHTML = svg;
      bindFunctions?.(container);
      container.dataset.mermaidRenderedTheme = theme;
    } catch (error) {
      document.getElementById(`d${svgId}`)?.remove();
      const message =
        error instanceof Error ? error.message : "Failed to render diagram";
      renderError(container, message);
    }
  }
}

function setupMermaid(): void {
  if (initialized) return;
  initialized = true;

  document.addEventListener("astro:page-load", () => {
    void renderMermaidDiagrams();
  });

  const observer = new MutationObserver(() => {
    void renderMermaidDiagrams();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
}

setupMermaid();
