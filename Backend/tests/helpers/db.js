import request from "supertest";
import pool from "../../src/config/db.js";
import { initDb } from "../../src/config/initDb.js";
// Empty every table, then let the app's own seed code fill them again.
export async function resetDb() {
  await initDb();
  await pool.query(
    "TRUNCATE users, password_resets, students, enrollments, courses RESTART IDENTITY CASCADE",
  );
  await initDb();
}
export async function closeDb() {
  await pool.end();
}
// An "agent" keeps cookies between requests, like a browser.
export async function loginAsAdmin(app) {
  const agent = request.agent(app);
  await agent
    .post("/api/auth/login")
    .send({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    })
    .expect(200);
  return agent;
}
export async function loginAsStudent(app, email = "sita@example.com") {
  const agent = request.agent(app);
  const account = { name: "Sita Sharma", email, password: "Password123" };
  await agent.post("/api/auth/register").send(account).expect(201);
  await agent.post("/api/auth/login").send(account).expect(200);
  return agent;
}
export { pool };
