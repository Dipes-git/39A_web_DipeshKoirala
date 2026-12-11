import test from "node:test";
import assert from "node:assert/strict";
import { validateLogin, validateRegister } from "../src/utils/validator.js";

test("registration validation accepts valid data", () => {
  assert.equal(
    validateRegister({
      name: "Dipesh Koirala",
      email: "dipesh@example.com",
      password: "strong-password",
    }),
    null,
  );
});

test("registration validation rejects invalid fields and oversized bcrypt input", () => {
  assert.match(validateRegister({ name: "D", email: "bad", password: "short" }), /Name/);
  assert.match(
    validateRegister({
      name: "Valid Name",
      email: "bad",
      password: "strong-password",
    }),
    /Email/,
  );
  assert.match(
    validateRegister({
      name: "Valid Name",
      email: "valid@example.com",
      password: "😀".repeat(19),
    }),
    /72 bytes/,
  );
});

test("login validation requires an email and password", () => {
  assert.match(validateLogin({ email: " ", password: "secret" }), /required/);
  assert.match(
    validateLogin({ email: "not-an-email", password: "secret" }),
    /Email/,
  );
  assert.match(
    validateLogin({ email: "valid@example.com", password: "😀".repeat(19) }),
    /72 bytes/,
  );
  assert.equal(
    validateLogin({ email: "dipesh@example.com", password: "secret" }),
    null,
  );
});
