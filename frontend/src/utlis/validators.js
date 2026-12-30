const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}
export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

export function validateStudent({ name,course }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters long";
  
  }
  if (course.trim().length < 2) {
    errors.course = "Course must be at least 2 characters long";
  }
  return errors;
}

export function validateCourse({ code, title, credits }) {
  const errors = {};
  if (code.trim().length < 2 || code.trim().length > 20) {
    errors.code = "code must be 2 characters long";
  }
  if (title.trim().length < 2) {
    errors.title = "title must be at least 2 characters";
  }
  const parsedCredits = Number(credits);
  if (
    credits === "" ||
    !Number.isInteger(parsedCredits) ||
    parsedCredits < 1 ||
    parsedCredits > 6
  ) {
    errors.credits = "Credits must be an integer between 1 and 6";
  }
  return errors;
}
export function validateReset({ password, confirmPassword }) {
  const errors = {};
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

export function validateForgot({ email }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  return errors;
}