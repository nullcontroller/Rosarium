export const compatibilityUrls = [
{
  "from": "/cases/customer-support-ai-dx/responsibility-boundary/",
  "to": "/cases/customer-support-ai-dx/poc-effect-evaluation/",
  "disposition": "統合",
  "fragments": {}
},
{
  "from": "/cases/customer-support-ai-dx/human-handoff/",
  "to": "/cases/customer-support-ai-dx/poc-effect-evaluation/",
  "disposition": "統合",
  "fragments": {}
},
{
  "from": "/cases/customer-support-ai-dx/customer-experience/",
  "to": "/cases/customer-support-ai-dx/poc-effect-evaluation/",
  "disposition": "統合",
  "fragments": {}
},
{
  "from": "/cases/customer-support-ai-dx/stopping-conditions/",
  "to": "/cases/customer-support-ai-dx/knowledge-design/",
  "disposition": "統合",
  "fragments": {}
},
{
  "from": "/cases/customer-support-ai-dx/design-principles/",
  "to": "/cases/customer-support-ai-dx/knowledge-design/",
  "disposition": "統合",
  "fragments": {}
},
  {
    from: "/cases/asset-management-app-a-architecture/architecture/",
    to: "/cases/asset-management-app-a-architecture/business-requirements/#投資判断のために何を実現したいか",
    disposition: "簡素化",
    fragments: {},
  },
  {
    from: "/cases/asset-management-app-a-architecture/backup-and-recovery/",
    to: "/cases/asset-management-app-a-architecture/development-management/#開発管理を委任する目的",
    disposition: "簡素化",
    fragments: {},
  },
  {
    "from": "/books/",
    "to": "/cases/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/career/details/",
    "to": "/career/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/career/profile/",
    "to": "/career/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/cases/customer-support-ai-dx/continuous-improvement/",
    "to": "/cases/customer-support-ai-dx/poc-metadata-improvement/",
    "disposition": "簡素化",
    "fragments": {}
  },
    {
    "from": "/search/",
    "to": "/?search=1",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/start-here/",
    "to": "/about/",
    "disposition": "簡素化",
    "fragments": {}
  },
  {
    "from": "/updates/",
    "to": "/",
    "disposition": "簡素化",
    "fragments": {}
  }
];
export const compatibilityFor = id => compatibilityUrls.find(item => item.from === `/${id.replace(/^\/+|\/+$/g, "")}/`);

export function compatibilityDestination(record, current) {
  let fragment; try { fragment = decodeURIComponent(current.hash.slice(1)); } catch { fragment = ""; }
  const target = new URL(record.fragments[fragment] || record.to, current.origin);
  for (const key of new Set(current.searchParams.keys())) if (!target.searchParams.has(key)) for (const value of current.searchParams.getAll(key)) target.searchParams.append(key,value);
  if (!record.fragments[fragment] && !target.hash) target.hash = current.hash;
  return target;
}
export function resolveCompatibilityHref(href) {
  const source = new URL(href, 'https://rosarium-tech.com');
  if (source.origin !== 'https://rosarium-tech.com') return href;
  const record = compatibilityUrls.find(record => record.from === source.pathname);
  if (!record) return href;
  const target = compatibilityDestination(record, source);
  return target.pathname+target.search+target.hash;
}
