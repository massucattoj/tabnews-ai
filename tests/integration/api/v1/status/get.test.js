import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      opened_connections: 1,
    });
  });

  // Teste sem expect de propósito, para ver o lint falhar no CI.
  test("responde com JSON", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
