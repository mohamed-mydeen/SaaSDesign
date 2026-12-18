import { createServer } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
const server = await createServer({
  mode: "production",
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const { App, pages } = await server.ssrLoadModule("/App.tsx");
  const shell = readFileSync("dist/index.html", "utf8");
  const [, title, description] = pages[""];
  const html = shell
    .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
    .replace(
      /name="description"\s+content="[^"]+"/,
      'name="description" content="' + description + '"',
    )
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + renderToString(createElement(App)) + "</div>",
    );
  writeFileSync("dist/index.html", html);
} finally {
  await server.close();
}
