import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 20000,
  withCredentials: false
});

export type CmsItem = {
  id: number;
  module: string;
  slug: string;
  title: string;
  summary: string;
  data: Record<string, unknown>;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type Project = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
};

function getArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data;

  if (data && typeof data === 'object') {
    const value = data as { items?: unknown; projects?: unknown; content?: unknown };

    if (Array.isArray(value.items)) return value.items as T[];
    if (Array.isArray(value.projects)) return value.projects as T[];
    if (Array.isArray(value.content)) return value.content as T[];
  }

  console.warn('API returned unexpected data; using an empty list:', data);
  return [];
}

export async function getProjects(): Promise<Project[]> {
  const { data } = await api.get('/projects');
  return getArray<Project>(data);
}

export async function getContent(module: string): Promise<CmsItem[]> {
  const { data } = await api.get(`/content/${module}`);
  return getArray<CmsItem>(data);
}

export async function sendContact(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return api.post('/contact', payload);
}

export function setAdminCredentials(username: string, password: string) {
  api.defaults.auth = { username, password };
  sessionStorage.setItem('hm_admin_user', username);
  sessionStorage.setItem('hm_admin_pass', password);
}

export function clearAdminCredentials() {
  delete api.defaults.auth;
  sessionStorage.removeItem('hm_admin_user');
  sessionStorage.removeItem('hm_admin_pass');
}

export function restoreAdminCredentials() {
  const u = sessionStorage.getItem('hm_admin_user');
  const p = sessionStorage.getItem('hm_admin_pass');

  if (u && p) api.defaults.auth = { username: u, password: p };

  return !!(u && p);
}
