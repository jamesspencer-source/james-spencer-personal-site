import assert from "node:assert/strict";
import { access, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

// Vite applies the same TypeScript transforms and Pages base path to this
// build-only module as to the browser bundle. It stays outside dist/.
const output = "node_modules/.vite/profile-html";
await build({
  logLevel: "error",
  build: {
    ssr: "src/App.tsx",
    outDir: output,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "profile.mjs" } },
  },
});

const { default: App } = await import(`../${output}/profile.mjs`);
// React 19 also emits a resource hint for the high-priority portrait. The
// matching responsive preload already lives in the document head.
const profile = renderToString(createElement(App)).replace(/^<link rel="preload" as="image"[^>]*\/>/, "");
const path = new URL("../dist/index.html", import.meta.url);
const template = await readFile(path, "utf8");
const placeholder = '<div id="root"></div>';
assert(template.includes(placeholder), "Missing document root");
const html = template.replace(placeholder, () => `<div id="root">${profile}</div>`);

assert.equal(profile.match(/<h1\b/g)?.length, 1);
assert(profile.includes("Harvard Medical School") && profile.includes("James M."));
assert.equal(html.match(/rel="preload" as="image"/g)?.length, 1, "Preload the portrait once");
assert(!html.includes("vendor-geo-"), "Keep geography out of the initial page load");
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate rendered id");
for (const [, target] of html.matchAll(/(?:href="#|aria-(?:labelledby|controls)=")([^"]+)"/g)) {
  assert(ids.includes(target), `Unresolved target: ${target}`);
}
// Test what visitors receive, including rows and links generated from the data.
assert.equal(profile.match(/class="position"/g)?.length, 4, "Missing appointment");
assert.equal(profile.match(/class="date"/g)?.length, 8, "Missing internship week");
assert.equal(profile.match(/aria-controls="meeting-details"/g)?.length, 4, "Missing conference city");
assert.equal(profile.match(/data-active="true"/g)?.length, 1, "Select one meeting at a time");
assert.equal(profile.match(/aria-pressed="true"/g)?.length, 1, "Select one city at a time");
const profileData = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
assert(html.includes(`href="${profileData.url}"`), "Profile address differs from the canonical URL");
assert(profile.includes(`href="${profileData.mainEntity.sameAs[0]}"`), "LinkedIn URL mismatch");
assert(profile.includes(`<p class="role">${profileData.mainEntity.jobTitle}</p>`), "Current job title differs from structured data");
const base = new URL(profileData.url).pathname;
const files = new Set([new URL(profileData.mainEntity.image).pathname]);
for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) files.add(asset);
for (const [, set] of html.matchAll(/(?:image)?[sS]rc[Ss]et="([^"]+)"/g)) {
  for (const entry of set.split(",")) files.add(entry.trim().split(/\s+/)[0]);
}
for (const file of files) {
  assert(file.startsWith(base) && !file.includes(".."), `Invalid Pages path: ${file}`);
  await access(new URL(file.slice(base.length), path));
}
await writeFile(path, html);
console.log("Rendered and checked the profile in dist/index.html.");
