import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useToast } from "../hooks/useToast";
import { resetPassword } from "../api/auth";
import { validateReset } from "../utlis/validators";
export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateReset(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await resetPassword(token, form.password);
      toast("Password updated. Please log in.");
      navigate("/login");
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }
  if (!token) {
    return (
      <AuthCard
        title="Link not complete"
        subtitle="This page needs the link from your email."
        footer={
          <Link to="/forgot-password" className="font-semibold text-brand-700">
            Ask for a new link
          </Link>
        }
      />
    );
  }
  return (
    <AuthCard
      title="Choose a new password"
      subtitle="Use at least 8 characters"
      footer={
        <Link to="/forgot-password" className="font-semibold text-brand-700">
          Need a new link?
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert>{serverError}</Alert>
        <PasswordInput
          id="password"
          name="password"
          label="New password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm new password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Saving..." : "Update password"}
        </Button>
      </form>
    </AuthCard>
  );
}
