import provenance from "../../brand/icon-provenance.json" with { type: "json" };

const assets = new Map(provenance.files
  .filter(record => record.path.startsWith("public/"))
  .map(record => {
    const path = record.path.slice("public/".length);
    return [path.replace(/\.[a-f0-9]{12}(?=\.png$)/, ""), path];
  }));

/** @param {string} name */
export function brandAsset(name) {
  const path = assets.get(name);
  if (!path) throw new Error(`Unknown approved brand asset: ${name}`);
  return path;
}
