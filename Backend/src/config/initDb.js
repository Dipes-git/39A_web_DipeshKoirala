import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createStudentsTable, seedStudents } from "../models/studentModel.js";
import { seedAdmin } from "./seedAdmin.js";
import { createCourseTables, seedCourses } from "../models/courseModel.js";
import { createPasswordResetsTable } from "../models/passwordResetModel.js";
export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createPasswordResetsTable();
  await createStudentsTable();
  await seedAdmin();
  await seedStudents();
  await createCourseTables();
  await seedCourses();
}
