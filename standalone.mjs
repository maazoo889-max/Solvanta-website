// Export the same single-page exhibition for direct use from a file:// URL.
import { build } from "esbuild";
import {
  readFile,
  writeFile,
  copyFile,
  cp,
  mkdir,
  readdir,
} from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const entry = `import Shell from "./src/app/Shell";
import Home from "./src/app/page";
const site=<Shell><Home/></Shell>;`;
const options = {
  bundle: true,
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"', "process.env.SOLVANTA_STANDALONE": '"true"' },
  plugins: [
    {
      name: "standalone-paths",
      setup(builder) {
        builder.onLoad({ filter: /\.tsx$/ }, async ({ path }) => {
          const source = await readFile(path, "utf8");
          return {
            loader: "tsx",
            contents: source
              .replace('import Image from "next/image";', '')
              .replace(
                'import { usePathname } from "next/navigation";',
                'const usePathname=()=>"/";',
              )
              .replaceAll('"/images/', '"images/')
              .replaceAll('"/company-profile.pdf"', '"company-profile.pdf"')
              .replaceAll('"/contact#division-"','"#division-"')
              .replaceAll('"/logo.webp"', '"images/logo.webp"')
              .replaceAll('"/services#service-"','"#service-"')
              .replace(/"\/(about|services|contact|projects|hse)"/g, '"#$1"')
              .replaceAll('"/"', '"#home"'),
          };
        });
      },
    },
  ],
};
const input = (contents) => ({
  contents: entry + contents,
  resolveDir: process.cwd(),
  loader: "tsx",
});
await mkdir(".next", { recursive: true });
await build({
  ...options,
  platform: "node",
  outfile: ".next/standalone-page.cjs",
  stdin: input(
    'import {renderToString} from "react-dom/server";module.exports=renderToString(site)',
  ),
});
const markup = require("./.next/standalone-page.cjs");
await build({
  ...options,
  platform: "browser",
  minify: true,
  outfile: "../script.js",
  stdin: input(
    'import {hydrateRoot} from "react-dom/client";hydrateRoot(document.getElementById("site"),site)',
  ),
});
await mkdir("../images", { recursive: true });
await cp("public/images/services", "../images/services", { recursive: true });
for(const name of await readdir("public/images")) if(/\.(webp|jpg)$/.test(name))await copyFile("public/images/"+name,"../images/"+name);
await copyFile("public/logo.webp","../images/logo.webp");
await copyFile("public/company-profile.pdf","../company-profile.pdf");
let css="";
for(const name of ["montserrat","inter"]) {
  const font = name + "-latin-wght-normal.woff2";
  await copyFile(
    "node_modules/@fontsource-variable/" + name + "/files/" + font,
    "../images/" + font,
  );
  await copyFile(
    "node_modules/@fontsource-variable/" + name + "/LICENSE",
    "../images/" + name + "-LICENSE.txt",
  );
  css +=
    "@font-face{font-family:" +
    name +
    ';src:url("images/' +
    font +
    '");font-display:swap;font-weight:100 900}\n';
}
await writeFile(
  "../style.css",
  css +
    ":root{--heading:montserrat;--body:inter}\n" +
    (await readFile("src/app/globals.css", "utf8")),
);
await writeFile(
  "../index.html",
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SOLVANTA CONTRACTING L.L.C. | Dubai, UAE</title>
<meta name="description" content="SOLVANTA mechanical and electrical installation, solar energy and civil contracting in the UAE.">
<link rel="stylesheet" href="style.css"><script src="script.js" defer></script></head>
<body><div id="site">${markup}</div></body></html>`,
);
