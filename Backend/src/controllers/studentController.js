import { generateId, students } from "../data/studentData.js";

export function getStudents(req, res) {
  const { course } = req.query;

  if (typeof course === "string" && course.trim()) {
    const filtered = students.filter(
      (item) => item.course.toLowerCase() === course.trim().toLowerCase(),
    );
    return res.json(filtered);
  }

  res.json(students);
}

export function getStudentById(req, res) {
  const id = Number(req.params.id);
  const foundStudent = students.find((item) => item.id === id);

  if (!foundStudent) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(foundStudent);
}

export function createStudent(req, res) {
  const { name, course } = req.body || {};

  if (typeof name !== "string" || !name.trim() ||
      typeof course !== "string" || !course.trim()) {
    return res.status(400).json({ message: "Name and course are required" });
  }

  const newStudent = { id: generateId(), name: name.trim(), course: course.trim() };
  students.push(newStudent);
  res.status(201).json(newStudent);
}

export function updateStudent(req, res) {
  const id = Number(req.params.id);
  const { name, course } = req.body || {};
  const foundStudent = students.find((item) => item.id === id);

  if (!foundStudent) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (typeof name !== "string" || !name.trim() ||
      typeof course !== "string" || !course.trim()) {
    return res.status(400).json({ message: "Invalid entries" });
  }

  foundStudent.name = name.trim();
  foundStudent.course = course.trim();
  res.json(foundStudent);
}

export function deleteStudent(req, res) {
  const id = Number(req.params.id);
  const index = students.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const removed = students.splice(index, 1)[0];
  res.json({ message: "Student deleted", student: removed });
}
