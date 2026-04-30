import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ROLES } from "../../../utils/constants";
import { useAuth } from "../../../contexts/AuthContext";
import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import Button from "../../../shared/components/Button";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      role: "student",
    },
  });

  const onSubmit = async (values) => {
    setServerError("");
    try {
      const session = await login(values);
      navigate(session.role === "student" ? "/users" : "/books");
    } catch (error) {
      setServerError(error.message || "Login failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-side">
          <div>
            <div className="topbar-kicker"></div>
            <h2>Library Portal</h2>
          </div>
          <p>
            Sign in as a student or librarian and explore books, users,
            transactions, and reports.
          </p>
        </div>

        <div className="auth-form-area">
          <h3>Login</h3>
          <p className="hint">Access the demo dashboard.</p>

          <form className="form" onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Enter a valid email",
                },
              })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />

            <Select
              label="Role"
              options={ROLES}
              error={errors.role?.message}
              {...register("role", { required: "Role is required" })}
            />

            {serverError && <div className="notice">{serverError}</div>}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Login"}
            </Button>
          </form>

          <p className="hint" style={{ marginTop: 18 }}>
            New here?{" "}
            <Link to="/register" style={{ color: "var(--accent)" }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
