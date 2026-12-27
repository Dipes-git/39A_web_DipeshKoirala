const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BCRYPT_BYTES = 72;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2 || name.trim().length > 100) {
    return "Name must be between 2 and 100 characters";
  }
  if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (Buffer.byteLength(password, "utf8") > MAX_BCRYPT_BYTES) {
    return "Password must be at most 72 bytes";
  }

  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (Buffer.byteLength(password, "utf8") > MAX_BCRYPT_BYTES) {
    return "Password must be at most 72 bytes";
  }

  return null;
}
 
export function validateStudent(body) {
const { name, course } = body ?? {};
if (typeof name !== "string" || typeof course !== "string") {
return "Name and course must be text";
}
if (name.trim().length < 2) {
return "Name must be at least 2 characters";
}
if (course.trim().length < 2) {
return "Course must be at least 2 characters";
}
return null;
}

export function validateCourse(body) {
const { code, title, credits } = body ?? {};
if (typeof code !== "string" || typeof title !== "string") {
return "Code and title must be text";
}
if (code.trim().length < 2 || code.trim().length > 20) {
return "Code must be 2 to 20 characters";
}
if (title.trim().length < 2) {
return "Title must be at least 2 characters";
}
if (!Number.isInteger(credits) || credits < 1 || credits > 6) {
return "Credits must be a whole number from 1 to 6";
}
return null;
}

export function validateForgot(body) {
const { email } = body ?? {};
if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
return "Enter a valid email address";
}
return null;
}
export function validateReset(body) {
const { token, password } = body ?? {};
if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) {
return "Reset link is invalid or has expired";
}
if (typeof password !== "string" || password.length < 8) {
return "Password must be at least 8 characters";
}
if (password.length > 72) {
return "Password must be at most 72 characters";
}
return null;
}