/** Browser-only view preferences; never reads article or bookmark storage. */
export function panelPreferences(value) {
  const scale = Number.isFinite(value?.scale) ? Math.round(value.scale / 10) * 10 : 100;
  const width = Number.isFinite(value?.width) ? value.width : 420;
  return { version: 1, scale: Math.min(150, Math.max(70, scale)), width: Math.min(720, Math.max(320, width)) };
}
export function panelWidthBounds(viewport, leftRail = 220) {
  return { min: 320, max: Math.max(320, Math.min(720, Math.floor(viewport - leftRail - 560))) };
}

export function prefixIdentifiers(root, prefix) {
    const elements = [root, ...root.querySelectorAll("*")];
    const ids = new Map();
    elements.forEach(node => { if (node.id) { const id = node.id; node.id = prefix + id; ids.set(id, node.id); } });
    elements.forEach(node => {
      for (const attribute of [...node.attributes]) {
        if (attribute.name === "id") continue;
        let value = attribute.value;
        if (["href", "xlink:href"].includes(attribute.name) && value.startsWith("#") && ids.has(value.slice(1))) value = "#" + ids.get(value.slice(1));
        if (["aria-labelledby", "aria-describedby"].includes(attribute.name)) value = value.split(/\s+/).map(id => ids.get(id) ?? id).join(" ");
        value = value.replace(/url\((['"]?)#([^)'"\s]+)\1\)/g, (match, _quote, id) => ids.has(id) ? `url(#${ids.get(id)})` : match);
        if (value !== attribute.value) node.setAttribute(attribute.name, value);
      }
    });
  }

export function fitReferenceMath(root) {
    for (const math of root.querySelectorAll(".katex")) {
      math.style.fontSize = "1em";
      const container = math.closest("td,th,.katex-display,p,li") ?? math.parentElement;
      const style = getComputedStyle(container);
      const available = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const natural = Math.max(math.scrollWidth, math.getBoundingClientRect().width);
      // KaTeX vertical-list struts can extend beyond the typographic advance width.
      if (available > 4 && natural > available - 4) math.style.fontSize = `${Math.max(.01, (available - 4) / natural)}em`;
    }

}
