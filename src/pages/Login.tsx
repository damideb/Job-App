import { Link, useNavigate } from "react-router-dom";
import image from "../assets/auth.png";
import { AuthBase } from "../api/authBase";
import { useState, useContext } from "react";
import { AuthContext } from "../Context/context";
import { AuthContextProvider } from "../types/types";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import Logo from "../components/Logo";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";

interface ErrorResponseData {
  msg: string;
}

export default function Login() {
  const { dispatch } = useContext(AuthContext) as AuthContextProvider;
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const Navigate = useNavigate();

  const login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userData = {
      email: formData.email,
      password: formData.password,
    };

    try {
      setIsLoggedIn(true);
      const data = await AuthBase.post("auth/login", userData);

      const { token, user } = data.data;
      if (token) {
        dispatch({
          type: "LOGIN",
          payload: { user: user.name },
        });
        toast.success("Login successful!");
        setTimeout(() => {
          Navigate("/dashboard");
        }, 2000);

        localStorage.setItem("token", token);
      }
    } catch (err) {
      const error = err as AxiosError<ErrorResponseData>;
      if (!error.response) {
        toast.error(
          "Network Error: Please check your internet connection and refresh."
        );
      }
      if (
        error.response?.data &&
        error.response.data.msg === "Invalid credentials"
      ) {
        toast.error(
          "Invalid credentials. Please type in the correct email or password."
        );
      } else {
        toast.error("Login Failed. Try again");
      }

      console.log(error);
    } finally {
      setIsLoggedIn(false);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="flex h-screen">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-8 bg-white">
        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="mb-8">
            <div className="mb-6">
              <Logo />
            </div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">
              Welcome back
            </h1>
            <p className="text-neutral-600">
              Log in to your account to continue tracking your job search
            </p>
          </div>

          {/* Form */}
          <form onSubmit={login} className="space-y-6 mb-8">
            {/* Email Input */}
            <div className="relative">
              <div className="absolute left-4 top-4 text-neutral-400">
                <FiMail size={20} />
              </div>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={formData.email}
                name="email"
                onChange={handleInput}
                placeholder="you@example.com"
                required
                className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <div className="absolute left-4 top-4 text-neutral-400">
                <FiLock size={20} />
              </div>
              <input
                type="password"
                id="password"
                autoComplete="current-password"
                name="password"
                onChange={handleInput}
                value={formData.password}
                placeholder="••••••••"
                required
                className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" />
                <span className="text-neutral-600">Remember me</span>
              </label>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoggedIn}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-medium"
            >
              {isLoggedIn ? "Logging in..." : "Log in"}
              {!isLoggedIn && <FiArrowRight size={18} />}
            </button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-neutral-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
              Sign up free
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-50 to-indigo-50 items-center justify-center p-12">
        <img
          src={image}
          alt="Job tracking illustration"
          className="max-w-full h-auto"
        />
      </div>
    </div>
  );
}
