// Reproduz o subdiretório e a resposta 404 do GitHub Pages no build estático.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

export default async function iniciar() {
  const raiz = resolve("out");
  const erro = await readFile(resolve(raiz, "404.html"));
  const tipos = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8",
    ".woff2": "font/woff2", ".svg": "image/svg+xml", ".txt": "text/plain", ".ico": "image/x-icon" };

  const servidor = createServer(async (req, res) => {
    try {
      const rota = new URL(req.url, "http://localhost").pathname;
      if (!rota.startsWith("/lacrei-saude/")) throw new Error();
      const arquivo = resolve(raiz, decodeURIComponent(rota.slice("/lacrei-saude/".length)), rota.endsWith("/") ? "index.html" : "");
      if (!arquivo.startsWith(raiz + sep)) throw new Error();
      // No Windows a exportação do segmento pode usar uma pasta para __PAGE__.
      const dados = await readFile(arquivo).catch(error => {
        if (process.platform !== "win32" || !arquivo.endsWith(".__PAGE__.txt")) throw error;
        return readFile(arquivo.replace(".__PAGE__.txt", sep + "__PAGE__.txt"));
      });
      res.writeHead(200, { "Content-Type": tipos[extname(arquivo)] || "application/octet-stream" }).end(dados);
    } catch {
      res.writeHead(404, { "Content-Type": tipos[".html"] }).end(erro);
    }
  });
  await new Promise((resolve, reject) => {
    servidor.once("error", reject);
    servidor.listen(43219, "127.0.0.1", resolve);
  });
  return () => new Promise(resolve => servidor.close(resolve));
}
