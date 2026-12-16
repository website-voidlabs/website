/**
 * Job openings, loaded at build time from the client's Google Sheet through the careers Apps Script
 * (apps-script/Code.gs). The page is static HTML; it is rebuilt when the client presses
 * "Publish jobs" in the Sheet, and once a day so roles past their closing date drop off.
 *
 * PUBLIC_CAREERS_API is the Apps Script web-app URL (…/exec). Without it:
 *   - `astro dev` shows the sample roles in src/data/jobs.sample.json, so the page can be worked on;
 *   - a production build shows no roles (the empty state) and prints a warning.
 * If the URL is set but the Sheet cannot be read, the build fails, so a broken fetch never
 * publishes an empty careers page over a good one.
 */
import sample from '../data/jobs.sample.json';

export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' | 'INTERN' | 'TEMPORARY';

export interface Job {
  id: string;
  title: string;
  team: string;
  location: string;
  type: EmploymentType;
  typeLabel: string;
  workplace: 'On-site' | 'Hybrid' | 'Remote';
  posted: string; // yyyy-mm-dd
  closes: string | null; // yyyy-mm-dd
  summary: string;
  description: string; // plain text: blank line = paragraph, "- " = bullet, "## " = subheading
  salaryMin: number | null; // INR per year
  salaryMax: number | null;
}

const TYPES: Record<string, [EmploymentType, string]> = {
  'full-time': ['FULL_TIME', 'Full-time'],
  'part-time': ['PART_TIME', 'Part-time'],
  contract: ['CONTRACTOR', 'Contract'],
  internship: ['INTERN', 'Internship'],
  temporary: ['TEMPORARY', 'Temporary'],
};
const WORKPLACES = { 'on-site': 'On-site', onsite: 'On-site', hybrid: 'Hybrid', remote: 'Remote' } as const;

const str = (v: unknown) => (v == null ? '' : String(v).trim());
const date = (v: unknown) => {
  const s = str(v);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
};
const num = (v: unknown) => {
  const n = Number(str(v).replace(/[,\s₹]/g, ''));
  return str(v) && Number.isFinite(n) && n > 0 ? n : null;
};
export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-');

/** Turn one Sheet row into a Job, or explain why it was skipped. */
function parse(row: Record<string, unknown>, i: number): Job | string {
  const title = str(row.title);
  const where = `Jobs row ${i + 2}${title ? ` ("${title}")` : ''}`;
  if (!title) return `${where}: title is empty`;
  const type = TYPES[str(row.type).toLowerCase()];
  if (!type) return `${where}: type must be one of ${Object.values(TYPES).map((t) => t[1]).join(', ')}`;
  const workplace = WORKPLACES[str(row.workplace).toLowerCase() as keyof typeof WORKPLACES] ?? 'On-site';
  const posted = date(row.posted);
  if (!posted) return `${where}: posted must be a date`;
  const summary = str(row.summary);
  const description = str(row.description);
  if (!summary || !description) return `${where}: summary and description are required`;
  return {
    id: slugify(str(row.id) || title),
    title,
    team: str(row.team),
    location: str(row.location) || 'India',
    type: type[0],
    typeLabel: type[1],
    workplace,
    posted,
    closes: date(row.closes),
    summary,
    description,
    salaryMin: num(row.salary_min),
    salaryMax: num(row.salary_max),
  };
}

let cache: Promise<Job[]> | undefined;

export function getJobs(): Promise<Job[]> {
  return (cache ??= load());
}

async function load(): Promise<Job[]> {
  const api = import.meta.env.PUBLIC_CAREERS_API as string | undefined;
  let rows: Record<string, unknown>[];
  if (!api) {
    if (import.meta.env.DEV) {
      rows = sample.jobs;
    } else {
      console.warn('[careers] PUBLIC_CAREERS_API is not set: the careers page is built with no open roles.');
      rows = [];
    }
  } else {
    const res = await fetch(`${api}?action=jobs`, { redirect: 'follow' });
    if (!res.ok) throw new Error(`[careers] Could not read jobs from the Sheet: HTTP ${res.status}`);
    const body = (await res.json()) as { ok: boolean; jobs?: Record<string, unknown>[]; error?: string };
    if (!body.ok || !Array.isArray(body.jobs)) throw new Error(`[careers] Jobs endpoint error: ${body.error ?? 'bad response'}`);
    rows = body.jobs;
  }

  const today = new Date().toISOString().slice(0, 10);
  const jobs: Job[] = [];
  const seen = new Set<string>();
  rows.forEach((row, i) => {
    const job = parse(row, i);
    if (typeof job === 'string') return console.warn(`[careers] Skipped ${job}`);
    if (job.closes && job.closes < today) return;
    if (seen.has(job.id)) return console.warn(`[careers] Skipped duplicate role id "${job.id}"`);
    seen.add(job.id);
    jobs.push(job);
  });
  return jobs.sort((a, b) => b.posted.localeCompare(a.posted));
}

/** "31 Dec 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
