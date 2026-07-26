import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      // AuthContext's onAuthStateChange populates `user` asynchronously;
      // redirect happens in the effect-driven check below via a short poll
      // is unreliable, so we redirect based on role fetched right after login.
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      setSubmitting(false);
      return;
    }
    setSubmitting(false);
  }

  // Redirect once the user object populates post-login.
  if (user) {
    if (user.role === "tenant") {
      navigate("/portal", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-4 bg-white dark:bg-brand-navy p-8 rounded-lg shadow"
      >
        <h1 className="text-xl font-semibold text-on-surface dark:text-white">
          Log in to Keystead
        </h1>

        {error && (
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
        )}

        <label className="flex flex-col gap-1 text-sm text-on-surface dark:text-white">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-11 px-3 rounded-md border border-gray-300 dark:border-gray-600 bg-transparent"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-on-surface dark:text-white">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="min-h-11 px-3 rounded-md border border-gray-300 dark:border-gray-600 bg-transparent"
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="min-h-11 rounded-lg bg-primary text-on-primary font-medium disabled:opacity-60"
        >
          {submitting ? "Logging in..." : "Log in"}
        </button>
      </form>
    </div>
  );
}
