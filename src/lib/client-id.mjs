/** Only the existing default GA cookie is understood; stream/session cookies are not client IDs. */
export function clientIdFromGaCookie(value) {
  return typeof value === 'string' ? /^GA1\.\d+\.(\d+\.\d+)$/.exec(value)?.[1] ?? null : null;
}

const validClientId = value => typeof value === 'string' && /^\d+\.\d+$/.test(value) && value.length <= 128;

/** Read only _ga. Cookie Store avoids obtaining unrelated cookie values on supported browsers. */
export async function readGaCookies(environment) {
  try {
    if (environment.cookieStore?.getAll) {
      const entries = await environment.cookieStore.getAll({ name: '_ga' });
      return { values: [...new Set(entries.filter(item => item.name === '_ga').map(item => item.value))], readable: true };
    }
    // Older browsers expose cookies only as one string. Retain only the exact _ga name.
    const values = [];
    for (const part of environment.document.cookie.split(';')) {
      const item = /^\s*_ga=([^;]*)$/.exec(part);
      if (item) values.push(item[1]);
    }
    return { values: [...new Set(values)], readable: true };
  } catch {
    return { values: [], readable: false };
  }
}

/** No loader, config, events, cookie writes or ID creation: query an already available tag only. */
export function readTagClientId(getTag, measurementId, timeoutMs = 1500) {
  return new Promise(resolve => {
    let finished = false, called = false;
    const finish = value => {
      if (finished) return;
      finished = true;
      clearTimeout(deadline);
      clearInterval(poll);
      resolve(validClientId(value) ? value : null);
    };
    const attempt = () => {
      if (finished || called) return;
      try {
        const tag = getTag();
        if (typeof tag !== 'function') return;
        called = true;
        tag('get', measurementId, 'client_id', finish);
      } catch { finish(null); }
    };
    const deadline = setTimeout(() => finish(null), timeoutMs);
    const poll = setInterval(attempt, Math.min(100, Math.max(1, Math.floor(timeoutMs / 5))));
    attempt();
  });
}

export async function readClientIdentity(environment, measurementId, timeoutMs = 1500) {
  const [cookie, tagId] = await Promise.all([
    readGaCookies(environment), readTagClientId(() => environment.gtag, measurementId, timeoutMs),
  ]);
  const ids = [...new Set(cookie.values.map(clientIdFromGaCookie).filter(Boolean))];
  const ambiguous = cookie.values.length > 1;
  const clientId = tagId || (!ambiguous && ids.length === 1 ? ids[0] : null);
  return { clientId, source: tagId ? 'tag' : clientId ? 'cookie' : null,
    cookieValues: cookie.values, cookieReadable: cookie.readable, ambiguous,
    mismatch: Boolean(tagId && ids.some(id => id !== tagId)) };
}

/** Coarse local labels, not fingerprinting or an assertion of the physical device model. */
export function browserLabels(navigator) {
  const ua = navigator.userAgent || '';
  const tablet = /iPad|Tablet/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
  const mobile = /Android|iPhone|iPod|Mobile/i.test(ua);
  const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) || tablet && navigator.platform === 'MacIntel' ? 'iOS / iPadOS' : /Windows/i.test(ua) ? 'Windows' : /Macintosh|Mac OS X/i.test(ua) ? 'macOS' : /Linux/i.test(ua) ? 'Linux' : '判定できません';
  const browser = /Edg(?:A|iOS)?\//.test(ua) ? 'Microsoft Edge' : /OPR\//.test(ua) ? 'Opera' : /(?:Firefox|FxiOS)\//.test(ua) ? 'Firefox' : /(?:Chrome|CriOS)\//.test(ua) ? 'Google Chrome' : /Safari\//.test(ua) ? 'Safari' : '判定できません';
  return { device: tablet ? 'タブレット' : mobile ? 'スマートフォン' : 'PC', os, browser };
}
