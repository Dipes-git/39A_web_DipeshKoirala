import pool from "../config/db.js";
export async function createPasswordResetsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS password_resets (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
token_hash TEXT UNIQUE NOT NULL,
expires_at TIMESTAMPTZ NOT NULL,
used_at TIMESTAMPTZ,
created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)
`);
}
export async function createResetToken(userId, tokenHash, minutes) {
  await pool.query(
    "DELETE FROM password_resets WHERE user_id = $1 AND used_at IS NULL",
    [userId],
  );
  await pool.query(
    `INSERT INTO password_resets (user_id, token_hash, expires_at)
VALUES ($1, $2, NOW() + make_interval(mins => $3))`,
    [userId, tokenHash, minutes],
  );
}
export async function consumeToken(tokenHash, passwordHash) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const found = await client.query(
      `SELECT id, user_id FROM password_resets
WHERE token_hash = $1 AND used_at IS NULL AND expires_at > NOW()
FOR UPDATE`,
      [tokenHash],
    );
    const reset = found.rows[0];
    if (!reset) {
      await client.query("ROLLBACK");
      return false;
    }
    await client.query("UPDATE users SET password_hash = $1 WHERE id = $2", [
      passwordHash,
      reset.user_id,
    ]);
    await client.query(
      "UPDATE password_resets SET used_at = NOW() WHERE user_id = $1 AND used_at IS NULL",
      [reset.user_id],
    );
    await client.query("COMMIT");
    return true;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
