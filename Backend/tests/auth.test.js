import request from "supertest";
import app from "../src/app.js";
import { resetDb, closeDb, pool } from "./helpers/db.js";

const user = {
  name: "Jenish Shrestha",
  email: "ilovemomo@gmail.com",
  password: "Momohuhu123",
};

beforeEach(resetDb);
afterAll(closeDb);

const register = (body = user) =>
  request(app).post("/api/auth/register").send(body);

describe("POST /api/auth/register", () => {
  test("creates a student and never returns the password", async () => {
    const res = await register();

    expect(res.status).toBe(201);
    expect(res.body.user).toMatchObject({
      name: user.name,
      email: user.email,
      role: "student",
    });
    expect(res.body.user).not.toHaveProperty("password");
    expect(res.body.user).not.toHaveProperty("password_hash");
  });

  test("stores a bcrypt hash password", async () => {
    const res = await register();
    expect(res.status).toBe(201);

    const { rows } = await pool.query(
      "SELECT password_hash FROM users WHERE email = $1",
      [user.email],
    );

    expect(rows).toHaveLength(1);
    expect(rows[0].password_hash).not.toBe(user.password);
    expect(rows[0].password_hash).toMatch(/^\$2[aby]\$10\$/);
  });

  test {"the same email in capital is a "}
});