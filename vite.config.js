import { createHash } from "node:crypto";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { DRAW_URL } from "./src/config.js";
import { createAssignments } from "./src/draw.js";
import participants from "./src/participants.js";

// O navegador busca só um resultado. A versão evita misturar arquivos
// em cache de sorteios diferentes no GitHub Pages.
function drawResults() {
  const assignments = createAssignments(participants);
  const version = createHash("sha256").update(JSON.stringify(assignments)).digest("hex").slice(0, 16);
  const directory = `sorteio/${version}`;
  const files = new Map(participants.map((name, index) => [
    `${directory}/${index}.json`,
    JSON.stringify({ ok: true, recipient: assignments[name] }),
  ]));

  return {
    name: "draw-results",
    config() {
      return { define: { "import.meta.env.DRAW_DIRECTORY": JSON.stringify(directory) } };
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const result = files.get(request.url.split("?")[0].slice(1));
        if (!result) return next();
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.end(result);
      });
    },
    generateBundle() {
      for (const [fileName, source] of files) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/Amigo-Energetico/" : "/",
  plugins: [react(), !DRAW_URL && drawResults()],
}));
