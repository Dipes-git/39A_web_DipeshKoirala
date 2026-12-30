import request from "supertest";
import app from "../src/app.js";
import { closeDb } from "./helpers/db.js";
afterAll(closeDb);
describe("basic routes", () => {
  test("GET /api/health answers 200 with JSON", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/json/);
    expect(res.body).toEqual({ status: "ok", message: "Server is healthy" });
  });
  test("GET / says hello as plain text", async () => {
    const res = await request(app).get("/");
    expect(res.text).toBe("Backend says hello");
  });
  test("an unknown route answers 404", async () => {
    const res = await request(app).get("/api/banana");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Route not found" });
  });
  test("CORS allows the React app to send cookies (Class 7)", async () => {
    const res = await request(app)
      .get("/api/health")
      .set("Origin", process.env.CLIENT_URL);
    expect(res.headers["access-control-allow-origin"]).toBe(
      process.env.CLIENT_URL,
    );
    expect(res.headers["access-control-allow-credentials"]).toBe("true");
  });
  test("broken JSON answers 400, not an HTML page", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .set("Content-Type", "application/json")
      .send('{ "name": "Mina", }');
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid JSON in request body");
  });
});
