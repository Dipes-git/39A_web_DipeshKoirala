import dotenv from "dotenv";
// Load the TEST settings before any app file is imported.
dotenv.config({ path: ".env.test", override: true, quiet: true });
// Safety lock: the tests empty every table.
if (!process.env.DB_NAME?.endsWith("_test")) {
  throw new Error("Refusing to run: DB_NAME must end with _test");
}
