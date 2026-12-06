// Última versión publicada del APK, leída en el build desde GitHub Releases.
// Si no hay release (o no hay red), la página muestra "Próximamente".

export const REPO = import.meta.env.RELEASE_REPO ?? 'bloqui/bloqui.github.io';
export const RELEASES_URL = `https://github.com/${REPO}/releases`;

export interface Release {
  version: string;
  url: string;
  sizeMb: string;
  date: Date;
  notesUrl: string;
}

let cache: Promise<Release | null> | undefined;

export function getRelease(): Promise<Release | null> {
  cache ??= fetchRelease();
  return cache;
}

async function fetchRelease(): Promise<Release | null> {
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'bloqui-landing-build',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) {
      if (res.status !== 404) console.warn(`[release] GitHub respondió ${res.status}`);
      return null;
    }
    const data = await res.json();
    const apk = (data.assets ?? []).find((a: { name: string }) => a.name.toLowerCase().endsWith('.apk'));
    if (!apk) {
      console.warn(`[release] ${data.tag_name} no trae un .apk`);
      return null;
    }
    return {
      version: String(data.tag_name).replace(/^v/i, ''),
      url: apk.browser_download_url,
      sizeMb: (apk.size / 1024 / 1024).toFixed(1),
      date: new Date(data.published_at),
      notesUrl: data.html_url,
    };
  } catch (err) {
    console.warn('[release] sin conexión con GitHub:', (err as Error).message);
    return null;
  }
}
