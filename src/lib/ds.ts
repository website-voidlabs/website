/**
 * voidlabs design system, rendered at build time.
 *
 * The design system ships its components as a React bundle (components/bundle.js) that attaches
 * itself to window.Voidlabs. We run that exact bundle in Node and render each component to static
 * HTML, so pages get the system's real markup without shipping React to the browser.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

export const DS_ROOT = path.join(process.cwd(), 'voidlabs-design-system');

type Components = Record<string, React.ComponentType<any>>;
let cached: Components | undefined;

function components(): Components {
  if (!cached) {
    const code = fs.readFileSync(path.join(DS_ROOT, 'components/bundle.js'), 'utf8');
    const win: Record<string, any> = { React };
    vm.runInNewContext(code, { window: win });
    cached = win.Voidlabs as Components;
  }
  return cached;
}

const SLOT = '%%VL_SLOT%%';
let renders = 0;

/** Render a design-system component to HTML. `slotHtml`, if given, is placed where its children go. */
export function renderDS(name: string, props: Record<string, unknown> = {}, slotHtml?: string): string {
  const C = components()[name];
  if (!C) throw new Error(`voidlabs design system has no component "${name}"`);
  const el = React.createElement(C, props, slotHtml === undefined ? undefined : SLOT);
  // A unique prefix keeps generated ids (field labels, SVG patterns) unique across one page.
  const html = renderToStaticMarkup(el, { identifierPrefix: `vl${renders++}-` });
  return slotHtml === undefined ? html : html.replace(SLOT, slotHtml);
}

/**
 * tokens.css switches to the Void (dark) theme only on [data-theme="dark"]. This returns the same
 * dark values wrapped in a prefers-color-scheme query, so the site follows the device setting
 * without JavaScript. Read from tokens.css so it never drifts from the system.
 */
export function autoDarkCss(): string {
  const css = fs.readFileSync(path.join(DS_ROOT, 'tokens.css'), 'utf8');
  const m = css.match(/\[data-theme="dark"\]\s*\{([^}]*)\}/);
  if (!m) throw new Error('tokens.css: dark theme block not found');
  return `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${m[1].trim()}}}`;
}

/** Inline an SVG asset from the design system (for logo files and graphics used as-is). */
export function dsAsset(rel: string): string {
  return fs.readFileSync(path.join(DS_ROOT, 'assets', rel), 'utf8');
}
