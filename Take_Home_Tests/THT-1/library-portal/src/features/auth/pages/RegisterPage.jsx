import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ROLES } from "../../../utils/constants";
import { useAuth } from "../../../contexts/AuthContext";
import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import Button from "../../../shared/components/Button";

export default function RegisterPage() {
  const { registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "student",
    },
  });

  const onSubmit = async (values) => {
    setServerError("");
    try {
      const session = await registerUser(values);
      navigate(session.role === "student" ? "/users" : "/books");
    } catch (error) {
      setServerError(error.message || "Registration failed");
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
          <p>Pick student or librarian and continue into the portal.</p>
        </div>

        <div className="auth-form-area">
          <h3>Register</h3>
          <p className="hint">Create your account and choose a role.</p>

          <form className="form" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-grid">
              <Input
                label="Full Name"
                placeholder="Your name"
                error={errors.name?.message}
                {...register("name", { required: "Name is required" })}
              />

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

              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                error={errors.confirmPassword?.message}
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
              />

              <Select
                label="Role"
                options={ROLES}
                error={errors.role?.message}
                {...register("role", { required: "Role is required" })}
              />

              <div style={{ display: "flex", alignItems: "end" }}>
                <Button type="submit" style={{ width: "100%" }} disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Register"}
                </Button>
              </div>
            </div>

            {serverError && <div className="notice">{serverError}</div>}
          </form>

          <p className="hint" style={{ marginTop: 18 }}>
            Already registered?{" "}
            <Link to="/login" style={{ color: "var(--accent)" }}>
              Go to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
