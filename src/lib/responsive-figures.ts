/** Progressive enhancement: viewport media remains the no-JS fallback. */
const observed = new Set<HTMLElement>();
let observer: ResizeObserver | undefined;
function fitFigure(figure: HTMLElement) {
  const width = figure.clientWidth;
  if (!width || !figure.isConnected) return;
  figure.querySelectorAll<HTMLPictureElement>("picture").forEach(picture => {
    const source = picture.querySelector("source");
    const image = picture.querySelector("img");
    if (!source || !image) return;
    const desktopWidth = Number(image.getAttribute("width")) || 660;
    const narrow = width < Math.min(660, desktopWidth);
    const media = narrow ? "all" : "not all";
    const imageWidth = narrow ? `${Number(source.getAttribute("width")) || 320}px` : "";
    if (source.media !== media) source.media = media;
    if (image.style.width !== imageWidth) image.style.width = imageWidth;
  });
}
export function fitResponsiveFigures(root: ParentNode = document) {
  // Search replaces a small number of illustrated FAQs; release detached nodes.
  for (const figure of observed) if (!figure.isConnected) {
    observer?.unobserve(figure); observed.delete(figure);
  }
  observer ??= new ResizeObserver(entries => entries.forEach(entry => fitFigure(entry.target as HTMLElement)));
  root.querySelectorAll<HTMLElement>("figure[data-visual-enrichment],figure[data-responsive-figure]").forEach(figure => {
    fitFigure(figure);
    if (!observed.has(figure)) { observed.add(figure); observer!.observe(figure); }
  });
}
