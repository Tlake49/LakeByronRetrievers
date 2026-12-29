import { copyFile, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDirectory = join(process.cwd(), "dist", "client");
const routes = ["about", "contact", "dams", "legacy-sires", "litters", "merch", "privacy", "sires", "training"];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/^\/+|\/+$/g, "");

if (basePath) {
  const prefixedOutput = join(outputDirectory, basePath);
  await rename(join(prefixedOutput, "_next"), join(outputDirectory, "_next"));
  await rm(prefixedOutput, { recursive: true, force: true });
}

await writeFile(join(outputDirectory, ".nojekyll"), "");

// Keep the conversion helper scoped to the litters page and in its static HTML head.
const littersHtmlPath = join(outputDirectory, "litters.html");
const littersHtml = await readFile(littersHtmlPath, "utf8");
const conversionScript = `<script>function gtagSendEvent(url) {
  var navigate = function () { if (typeof url === 'string') window.location.href = url; };
  if (typeof gtag !== 'function') { navigate(); return false; }
  var timer = window.setTimeout(navigate, 2100);
  gtag('event', 'ads_conversion_Request_quote_1', {
    event_callback: function () { window.clearTimeout(timer); navigate(); },
    event_timeout: 2000
  });
  return false;
}</script>`;
if (!littersHtml.includes("</head>")) throw new Error("Litters page is missing a head element.");
await writeFile(littersHtmlPath, littersHtml.replace("</head>", `${conversionScript}</head>`));

for (const route of routes) {
  const routeDirectory = join(outputDirectory, route);
  await mkdir(routeDirectory, { recursive: true });
  await copyFile(join(outputDirectory, `${route}.html`), join(routeDirectory, "index.html"));
}
