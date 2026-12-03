import fs from'node:fs';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
/** Shared build-time markup for authored Markdown and static Astro pages. */
export function visualFigure(spec){
 if(!/^[a-z0-9-]+$/.test(spec.id))throw new Error('Invalid visual figure ID');
 const asset=(mobile,theme)=>`/assets/visual-enrichment/${spec.id}-${mobile?'mobile':'desktop'}-${theme}.svg`;
 const dims=(mobile,theme)=>{const svg=fs.readFileSync('public'+asset(mobile,theme),'utf8'),m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);if(!m)throw new Error('Missing SVG dimensions');return`width="${m[1]}" height="${m[2]}"`;};
 const picture=theme=>`<picture><source media="(max-width:700px)" srcset="${asset(true,theme)}" ${dims(true,theme)}><img class="diagram-${theme}" src="${asset(false,theme)}" ${dims(false,theme)} alt="${escape(spec.alt)}" loading="lazy" decoding="async"></picture>`;
 return`<figure class="diagram diagram-static" data-visual-enrichment="${spec.id}"${spec.anchorId?` id="${escape(spec.anchorId)}"`:""}${spec.captionId?` aria-labelledby="${escape(spec.captionId)}"`:''}>${picture('light')}${picture('dark')}<figcaption${spec.captionId?` id="${escape(spec.captionId)}"`:''}>${escape(spec.caption??spec.title)}</figcaption></figure>`;
}
