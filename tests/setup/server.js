import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");
const STARTUP_TIMEOUT_MS = 30_000;

// Pede uma porta livre ao sistema, para não colidir com um `npm run dev` aberto.
function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, child) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de subir (código ${child.exitCode}).`,
      );
    }

    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s.`);
}

function stopServer(child) {
  if (child.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    child.once("exit", resolve);
    // Grupo de processos inteiro: o `next start` pode ter processos filhos.
    process.kill(-child.pid, "SIGTERM");
  });
}

export default async function setup(project) {
  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;

  const child = spawn(
    process.execPath,
    [NEXT_BIN, "start", "-p", String(port)],
    {
      detached: true,
      stdio: ["ignore", "inherit", "inherit"],
    },
  );

  try {
    await waitForServer(baseUrl, child);
  } catch (error) {
    await stopServer(child);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(child);
}
