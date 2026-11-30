// TUVAL v9.0 Local Auto-Save & Last-3 Projects Store
// Preserves all Visual Studio multi-page edits, custom color palettes & Code IDE files across F5 refreshes.
// Strictly 100% localStorage (zero server uploads, zero tracking cookies).

const STORE_KEY = 'tuval_projects_v9';
export const MAX_LOCAL_PROJECTS = 3;

export function createProjectId() {
  return `prj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function readRawStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return { activeId: null, projects: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.projects)) return { activeId: null, projects: [] };
    return {
      activeId: parsed.activeId || parsed.projects[0]?.id || null,
      projects: parsed.projects.slice(0, MAX_LOCAL_PROJECTS),
    };
  } catch {
    return { activeId: null, projects: [] };
  }
}

function stripHeavyInlineImages(html = '') {
  return String(html || '').replace(
    /src=(["'])data:image\/[^"']{180000,}\1/gi,
    'src="assets/images/templates/agency-studio.webp"'
  );
}

function writeRawStore(store) {
  const clean = {
    activeId: store.activeId || store.projects[0]?.id || null,
    projects: (store.projects || []).slice(0, MAX_LOCAL_PROJECTS),
  };
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(clean));
    return true;
  } catch {
    // Quota fallback 1: strip giant inline base64 images from older inactive slots
    try {
      const trimmed = {
        activeId: clean.activeId,
        projects: clean.projects.map((p) => {
          if (p.id === clean.activeId) return p;
          return {
            ...p,
            pages: Array.isArray(p.pages)
              ? p.pages.map((pg) => ({ ...pg, html: stripHeavyInlineImages(pg.html) }))
              : p.pages,
          };
        }),
      };
      localStorage.setItem(STORE_KEY, JSON.stringify(trimmed));
      return true;
    } catch {
      // Quota fallback 2: keep only active project with heavy images stripped
      try {
        const active = clean.projects.find((p) => p.id === clean.activeId) || clean.projects[0];
        if (!active) return false;
        const lite = {
          ...active,
          pages: Array.isArray(active.pages)
            ? active.pages.map((pg) => ({ ...pg, html: stripHeavyInlineImages(pg.html) }))
            : active.pages,
        };
        localStorage.setItem(STORE_KEY, JSON.stringify({ activeId: lite.id, projects: [lite] }));
        return true;
      } catch {
        return false;
      }
    }
  }
}

export function listLocalProjects() {
  const store = readRawStore();
  return [...store.projects].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export function getActiveProjectId() {
  return readRawStore().activeId;
}

export function getActiveLocalProject() {
  const store = readRawStore();
  if (!store.projects.length) return null;
  return store.projects.find((p) => p.id === store.activeId) || store.projects[0] || null;
}

export function getLocalProjectById(id) {
  if (!id) return null;
  return readRawStore().projects.find((p) => p.id === id) || null;
}

export function upsertLocalProject(project, { makeActive = true } = {}) {
  if (!project || typeof project !== 'object') return null;
  const store = readRawStore();
  const id = project.id || createProjectId();
  const record = {
    ...project,
    id,
    name: String(project.name || 'Adsız Proje').trim().slice(0, 64),
    updatedAt: Date.now(),
  };

  const others = store.projects.filter((p) => p.id !== id);
  const nextProjects = [record, ...others].slice(0, MAX_LOCAL_PROJECTS);
  const nextActiveId = makeActive ? id : store.activeId || id;
  writeRawStore({ activeId: nextActiveId, projects: nextProjects });
  return record;
}

export function setActiveLocalProject(id) {
  const store = readRawStore();
  const found = store.projects.find((p) => p.id === id);
  if (!found) return null;
  store.activeId = id;
  writeRawStore(store);
  return found;
}

export function deleteLocalProject(id) {
  const store = readRawStore();
  const nextProjects = store.projects.filter((p) => p.id !== id);
  const nextActiveId = store.activeId === id ? nextProjects[0]?.id || null : store.activeId;
  writeRawStore({ activeId: nextActiveId, projects: nextProjects });
  return {
    projects: nextProjects,
    active: nextProjects.find((p) => p.id === nextActiveId) || null,
  };
}

export function clearAllLocalProjects() {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {}
}

export function formatRelativeTimeTr(ts) {
  if (!ts) return 'Az önce';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 15) return 'Az önce';
  if (diffSec < 60) return `${diffSec} sn önce`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} dk önce`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} sa önce`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay} gün önce`;
}
