import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  // 2FA states
  const [requiresOTP, setRequiresOTP] = useState(false);
  const [challengeToken, setChallengeToken] = useState("");
  const [otp, setOtp] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    setApiError("");
  };

  // Save actual login token
  const completeLogin = (data) => {
    if (!data.token) {
      setApiError("Authentication token is missing.");
      return;
    }

    localStorage.setItem("token", data.token);

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    navigate("/dashboard");
  };

  // Step 1: Email and Password Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setApiError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.message || "Invalid email or password.");
        return;
      }

      // 2FA enabled
      if (data.requiresTwoFactor) {
        if (!data.challengeToken) {
          setApiError("Login challenge token is missing.");
          return;
        }

        setChallengeToken(data.challengeToken);
        setRequiresOTP(true);
        setApiError("");
        return;
      }

      // Normal login
      completeLogin(data);
    } catch (error) {
      console.error("Login Error:", error);
      setApiError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify Login OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      setApiError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
    setApiError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/security/2fa/verify-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            challengeToken,
            otp,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.message || "OTP verification failed.");
        return;
      }

      // Save actual JWT and enter dashboard
      completeLogin(data);
    } catch (error) {
      console.error("OTP Verification Error:", error);
      setApiError("Unable to verify OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            {requiresOTP ? "Verify Your Identity" : "Sign in to your account"}
          </h2>

          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {requiresOTP
              ? "Enter the 6-digit code sent to your email."
              : "Welcome back! Please enter your details"}
          </p>
        </div>

        <form
          className="mt-8 space-y-6 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg"
          onSubmit={requiresOTP ? handleVerifyOTP : handleSubmit}
        >
          {apiError && (
            <div className="p-3 rounded-lg bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-sm">
              {apiError}
            </div>
          )}

          {!requiresOTP ? (
            <>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Email Address
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  autoComplete="email"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.email
                      ? "border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  } bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />

                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <PasswordInput
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                error={errors.password}
                required
                autoComplete="current-password"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="rememberMe"
                    name="rememberMe"
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 text-emerald-600 border-gray-300 rounded"
                  />

                  <label
                    htmlFor="rememberMe"
                    className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
                  >
                    Remember me
                  </label>
                </div>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-emerald-600"
                >
                  Forgot password?
                </Link>
              </div>
            </>
          ) : (
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Enter 6-digit OTP
              </label>

              <input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                  setApiError("");
                }}
                placeholder="000000"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-center tracking-widest text-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Your OTP expires in 5 minutes.
              </p>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading}
            className="w-full"
          >
            {loading
              ? "Please wait..."
              : requiresOTP
                ? "Verify & Login"
                : "Sign in"}
          </Button>

          {requiresOTP ? (
            <button
              type="button"
              onClick={() => {
                setRequiresOTP(false);
                setChallengeToken("");
                setOtp("");
                setApiError("");
              }}
              className="w-full text-sm text-emerald-600 hover:text-emerald-500"
            >
              Back to Login
            </button>
          ) : (
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-medium text-emerald-600 hover:text-emerald-500"
                >
                  Sign up
                </Link>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
