/**
 * voidlabs careers: Google Apps Script bound to the careers Google Sheet.
 *
 *   GET  ?action=jobs   → open roles as JSON (read by the website build)
 *   POST (JSON body)    → one job application: stored as a row in "Applications", resume in Drive
 *   Menu "voidlabs"     → Publish jobs to website (rebuilds the site), first-time setup
 *   Daily trigger       → deletes applications older than RETENTION_MONTHS, rebuilds the site
 *
 * Setup steps are in apps-script/README.md. Keep RETENTION_MONTHS in step with the website
 * (src/lib/site.ts → privacy.retentionMonths), since the form's privacy notice states it.
 */

const JOBS_SHEET = 'Jobs';
const APPLICATIONS_SHEET = 'Applications';
const RESUME_FOLDER_NAME = 'voidlabs careers: resumes';
const RETENTION_MONTHS = 6;
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const MIN_FILL_MS = 3000;
const TZ = 'Asia/Kolkata';

const JOB_HEADERS = ['id', 'title', 'team', 'location', 'type', 'workplace', 'status', 'posted', 'closes', 'summary', 'description', 'salary_min', 'salary_max'];
const JOB_NOTES = {
  id: 'Short web id, e.g. composite-engineer. Leave empty to make one from the title. Do not change it once a role is live.',
  title: 'Role title in sentence case, e.g. Composite structures engineer.',
  team: 'e.g. Engineering, Avionics, Operations.',
  location: 'City, country, e.g. Bengaluru, India.',
  type: 'Full-time, Part-time, Contract, Internship or Temporary.',
  workplace: 'On-site, Hybrid or Remote.',
  status: 'Open shows the role on the website. Closed hides it.',
  posted: 'Date the role opened.',
  closes: 'Optional. The role disappears from the website after this date.',
  summary: 'One or two sentences shown on the role card.',
  description: 'Full description. Blank line = new paragraph. Start a line with "- " for a bullet, "## " for a subheading.',
  salary_min: 'Optional, INR per year, numbers only. Shown to Google Jobs, not on the page.',
  salary_max: 'Optional, INR per year, numbers only.',
};
const APPLICATION_HEADERS = ['Received (IST)', 'Application ID', 'Role ID', 'Role', 'Name', 'Email', 'Phone', 'LinkedIn or portfolio', 'Resume', 'Consent', 'Status', 'Notes', 'Resume file ID'];
const APPLICATION_STATUSES = ['New', 'Reviewing', 'Interview', 'Offer', 'Hired', 'Rejected'];

const RESUME_TYPES = {
  pdf: { mime: 'application/pdf', magic: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  doc: { mime: 'application/msword', magic: [0xd0, 0xcf, 0x11, 0xe0] }, // OLE2
  docx: { mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', magic: [0x50, 0x4b, 0x03, 0x04] }, // ZIP
};

/* ------------------------------------------------------------------ menu */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('voidlabs')
    .addItem('Publish jobs to website', 'publishJobs')
    .addSeparator()
    .addItem('First-time setup', 'setup')
    .addToUi();
}

/** Creates the two tabs, their headers and dropdowns, the resume folder and the daily trigger. Safe to run again. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  const props = PropertiesService.getScriptProperties();

  const jobs = ensureSheet_(ss, JOBS_SHEET, JOB_HEADERS);
  JOB_HEADERS.forEach((h, i) => jobs.getRange(1, i + 1).setNote(JOB_NOTES[h] || ''));
  const col = (name) => JOB_HEADERS.indexOf(name) + 1;
  const list = (values) => SpreadsheetApp.newDataValidation().requireValueInList(values, true).setAllowInvalid(false).build();
  jobs.getRange(2, col('type'), 999).setDataValidation(list(['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary']));
  jobs.getRange(2, col('workplace'), 999).setDataValidation(list(['On-site', 'Hybrid', 'Remote']));
  jobs.getRange(2, col('status'), 999).setDataValidation(list(['Open', 'Closed']));
  const dateRule = SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build();
  jobs.getRange(2, col('posted'), 999).setDataValidation(dateRule).setNumberFormat('yyyy-mm-dd');
  jobs.getRange(2, col('closes'), 999).setDataValidation(dateRule).setNumberFormat('yyyy-mm-dd');
  jobs.getRange(2, col('description'), 999).setWrap(true);
  if (jobs.getLastRow() < 2) {
    // A closed example row shows the format. Closed roles never reach the website.
    const example = {
      id: 'example-role', title: 'Example role (copy this row)', team: 'Engineering', location: 'Bengaluru, India',
      type: 'Full-time', workplace: 'On-site', status: 'Closed', posted: new Date(), closes: '',
      summary: 'One or two sentences that appear on the role card.',
      description: 'A short intro paragraph.\n\n## What you will do\n- First responsibility\n- Second responsibility\n\n## What you bring\n- First requirement\n- Second requirement',
      salary_min: '', salary_max: '',
    };
    jobs.getRange(2, 1, 1, JOB_HEADERS.length).setValues([JOB_HEADERS.map((h) => example[h])]);
  }

  const apps = ensureSheet_(ss, APPLICATIONS_SHEET, APPLICATION_HEADERS);
  apps.getRange(2, APPLICATION_HEADERS.indexOf('Status') + 1, 999).setDataValidation(list(APPLICATION_STATUSES));
  apps.hideColumns(APPLICATION_HEADERS.indexOf('Resume file ID') + 1);

  if (!props.getProperty('RESUME_FOLDER_ID')) {
    const folder = DriveApp.createFolder(RESUME_FOLDER_NAME);
    props.setProperty('RESUME_FOLDER_ID', folder.getId());
  }

  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'dailyMaintenance')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailyMaintenance').timeBased().everyDays(1).atHour(3).inTimezone(TZ).create();

  const done = 'Setup complete. Add roles in the Jobs tab, then use voidlabs → Publish jobs to website.';
  try {
    SpreadsheetApp.getUi().alert(done);
  } catch (err) {
    console.log(done); // run from the script editor, where there is no Sheet window
  }
}

function ensureSheet_(ss, name, headers) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  return sheet;
}

/** Menu action: checks the Jobs tab, then asks the host to rebuild the website. */
function publishJobs() {
  let ui = null;
  try { ui = SpreadsheetApp.getUi(); } catch (err) { /* run from the script editor: messages go to the log */ }
  const say = (msg) => (ui ? ui.alert(msg) : console.log(msg));
  const { jobs, problems } = readJobs_();
  if (problems.length) {
    if (!ui) {
      console.warn('Skipped rows:\n' + problems.join('\n'));
    } else {
      const answer = ui.alert('Some rows will not be published', problems.join('\n') + '\n\nPublish the other roles anyway?', ui.ButtonSet.YES_NO);
      if (answer !== ui.Button.YES) return;
    }
  }
  try {
    const report = triggerRebuild_();
    say(`Publishing ${jobs.length} open ${jobs.length === 1 ? 'role' : 'roles'}. The website updates in about 2 minutes.\n\n${report}`);
  } catch (err) {
    say(`The website was not updated: ${err.message}`);
  }
}

/** Runs once a day: removes expired applications, then rebuilds so roles past their closing date drop off. */
function dailyMaintenance() {
  purgeOldApplications_();
  try {
    triggerRebuild_();
  } catch (err) {
    console.error(`Daily rebuild failed: ${err.message}`);
  }
}

/**
 * Asks Vercel to rebuild the live and test sites.
 * Script property DEPLOY_HOOK_URLS: one or more Vercel deploy hook URLs (main, develop), separated by commas or new lines.
 */
function triggerRebuild_() {
  const hooks = String(PropertiesService.getScriptProperties().getProperty('DEPLOY_HOOK_URLS') || '')
    .split(/[\s,]+/)
    .filter(Boolean);
  if (!hooks.length) throw new Error('no deploy hook is set up. See apps-script/README.md, "Connect Vercel".');
  const results = hooks.map((hook, i) => {
    const res = UrlFetchApp.fetch(hook, { method: 'post', muteHttpExceptions: true });
    const line = `Hook ${i + 1} (${hook.replace(/^https?:\/\//, '').split('/')[0]}): HTTP ${res.getResponseCode()} ${res.getContentText().slice(0, 200)}`;
    console.log(line);
    return { ok: res.getResponseCode() >= 200 && res.getResponseCode() < 300, line };
  });
  if (results.some((r) => !r.ok)) throw new Error(results.map((r) => r.line).join('\n'));
  return results.map((r) => r.line).join('\n');
}

/* ------------------------------------------------------------------ jobs */

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || '';
  if (action !== 'jobs') return json_({ ok: false, error: 'Unknown action' });
  const { jobs } = readJobs_();
  return json_({ ok: true, jobs });
}

/** Open, unexpired roles from the Jobs tab, plus a list of rows that could not be used. */
function readJobs_() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(JOBS_SHEET);
  if (!sheet) return { jobs: [], problems: ['The Jobs tab is missing. Run voidlabs → First-time setup.'] };
  const values = sheet.getDataRange().getValues();
  const headers = values.shift().map((h) => String(h).trim().toLowerCase());
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  const jobs = [];
  const problems = [];
  values.forEach((row, i) => {
    const r = {};
    headers.forEach((h, c) => { r[h] = row[c] instanceof Date ? Utilities.formatDate(row[c], TZ, 'yyyy-MM-dd') : String(row[c]).trim(); });
    if (!r.title && !r.status) return; // empty row
    if (r.status.toLowerCase() !== 'open') return;
    if (r.closes && r.closes < today) return;
    const missing = ['title', 'type', 'posted', 'summary', 'description'].filter((k) => !r[k]);
    if (missing.length) return problems.push(`Row ${i + 2} (${r.title || 'no title'}): fill in ${missing.join(', ')}.`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.posted)) return problems.push(`Row ${i + 2} (${r.title}): posted must be a date.`);
    r.id = r.id || slug_(r.title);
    jobs.push(r);
  });
  return { jobs, problems };
}

function slug_(s) {
  return String(s).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-');
}

/* ---------------------------------------------------------- applications */

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'The form data could not be read. Reload the page and send it again.' });
  }

  // Spam: the hidden field must stay empty and a person needs a few seconds to fill the form.
  // Bots get a normal-looking answer so they do not adapt.
  if (str_(data.website) || !(Number(data.elapsedMs) >= MIN_FILL_MS)) return json_({ ok: true });

  const job = readJobs_().jobs.find((j) => j.id === str_(data.jobId));
  if (!job) return json_({ ok: false, error: 'This role is no longer open. Reload the page to see current roles.' });

  const name = str_(data.name);
  const email = str_(data.email).toLowerCase();
  const phone = str_(data.phone);
  const link = str_(data.link);
  if (name.length < 2 || name.length > 120) return fieldError_('name', 'Enter your full name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) return fieldError_('email', 'Enter an email address like name@example.com.');
  if (phone.replace(/\D/g, '').length < 8 || phone.length > 30) return fieldError_('phone', 'Enter a phone number with country code, like +91 98765 43210.');
  if (link && (!/^https?:\/\/\S+\.\S+/.test(link) || link.length > 300)) return fieldError_('link', 'Enter a full web address starting with https://, or leave this empty.');
  if (data.consent !== true) return fieldError_('consent', 'Tick the box so we can store and assess your application.');

  // Resume: extension, size and the file's first bytes must all agree.
  const resume = data.resume || {};
  const ext = (String(resume.name || '').match(/\.(pdf|docx?)$/i) || [])[1];
  const type = ext && RESUME_TYPES[ext.toLowerCase()];
  if (!type) return fieldError_('resume', 'Attach your resume as a PDF, DOC or DOCX file.');
  let bytes;
  try {
    bytes = Utilities.base64Decode(String(resume.data || ''));
  } catch (err) {
    return fieldError_('resume', 'This file could not be read. Attach it again.');
  }
  if (!bytes.length) return fieldError_('resume', 'This file is empty. Attach your resume again.');
  if (bytes.length > MAX_RESUME_BYTES) return fieldError_('resume', 'Attach a resume of 5 MB or less.');
  if (!type.magic.every((b, i) => (bytes[i] & 0xff) === b)) return fieldError_('resume', `This file is not a real ${ext.toUpperCase()} file. Save your resume as PDF and attach it again.`);

  // A double click or a resend within 10 minutes is the same application.
  const cache = CacheService.getScriptCache();
  const dupKey = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, `${email}|${job.id}`));
  if (cache.get(dupKey)) return json_({ ok: true, id: cache.get(dupKey) });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const now = new Date();
    const id = `VL-${Utilities.formatDate(now, TZ, 'yyyyMMdd')}-${Utilities.getUuid().slice(0, 4).toUpperCase()}`;
    const folder = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('RESUME_FOLDER_ID'));
    const fileName = `${Utilities.formatDate(now, TZ, 'yyyy-MM-dd')} ${name} - ${job.title} (${id}).${ext.toLowerCase()}`.replace(/[\\/:*?"<>|]/g, '');
    const file = folder.createFile(Utilities.newBlob(bytes, type.mime, fileName));

    SpreadsheetApp.getActive().getSheetByName(APPLICATIONS_SHEET).appendRow([
      Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm'),
      id,
      job.id,
      cell_(job.title),
      cell_(name),
      cell_(email),
      cell_(phone),
      cell_(link),
      file.getUrl(),
      `Yes, ${Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm')} IST`,
      'New',
      '',
      file.getId(),
    ]);
    cache.put(dupKey, id, 600);
    return json_({ ok: true, id });
  } finally {
    lock.releaseLock();
  }
}

/** Deletes applications older than RETENTION_MONTHS: the row, and the resume (moved to Drive's trash). */
function purgeOldApplications_() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(APPLICATIONS_SHEET);
  if (!sheet || sheet.getLastRow() < 2) return;
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);
  const cutoffText = Utilities.formatDate(cutoff, TZ, 'yyyy-MM-dd HH:mm');
  const received = APPLICATION_HEADERS.indexOf('Received (IST)');
  const fileId = APPLICATION_HEADERS.indexOf('Resume file ID');
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, APPLICATION_HEADERS.length).getValues();
  for (let i = rows.length - 1; i >= 0; i--) {
    const when = rows[i][received] instanceof Date ? Utilities.formatDate(rows[i][received], TZ, 'yyyy-MM-dd HH:mm') : String(rows[i][received]);
    if (!when || when >= cutoffText) continue;
    if (rows[i][fileId]) {
      try { DriveApp.getFileById(rows[i][fileId]).setTrashed(true); } catch (err) { console.warn(`Resume ${rows[i][fileId]} not found`); }
    }
    sheet.deleteRow(i + 2);
  }
}

/* --------------------------------------------------------------- helpers */

function str_(v) {
  return v == null ? '' : String(v).trim();
}

/** Stops a value being read as a formula when the Sheet is opened or downloaded as Excel. */
function cell_(v) {
  const s = str_(v);
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}

function fieldError_(field, error) {
  return json_({ ok: false, field, error });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
