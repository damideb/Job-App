import { Link, useNavigate } from "react-router-dom";
import image from "../assets/auth.png";
import { useState } from "react";
import { AuthBase } from "../api/authBase";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import Logo from "../components/Logo";
import { FiMail, FiUser, FiLock, FiCheck, FiArrowRight } from "react-icons/fi";

export default function Register() {
  const [formData, setFormData] = useState({ email: "", password: "", username: '', matchPassword: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState(false);
  const Navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (errors || !formData.email || !formData.username || !formData.password) {
      toast.error("Please fill in all fields correctly");
      return false;
    }

    const userData = {
      email: formData.email,
      password: formData.password,
      name: formData.username,
    };

    setIsLoading(true);

    try {
      const data = await AuthBase.post("auth/register", userData);
      const { token } = data.data;
      
      if (token) {
        localStorage.setItem("token", token);
        toast.success('Registration successful!');
        setTimeout(() => {
          Navigate('/dashboard');
        }, 1500);
      }
    } catch (err) {
      const error = err as AxiosError;
      if (!error.response) {
        toast.error("Network Error: Please check your internet connection and refresh.");
      } else {
        toast.error('Registration failed. Try again');
      }
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const validateInput = () => {
    if (formData.password !== formData.matchPassword) {
      setErrors(true);
    } else {
      setErrors(false);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-8 bg-white overflow-y-auto">
        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="mb-8">
            <div className="mb-6">
              <Logo />
            </div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">
              Get started
            </h1>
            <p className="text-neutral-600">
              Create your account to start tracking your job search
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-5 mb-8">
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

            {/* Username Input */}
            <div className="relative">
              <div className="absolute left-4 top-4 text-neutral-400">
                <FiUser size={20} />
              </div>
              <input
                type="text"
                id="username"
                autoComplete="name"
                value={formData.username}
                name="username"
                onChange={handleInput}
                placeholder="John Doe"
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
                autoComplete="new-password"
                value={formData.password}
                name="password"
                onChange={handleInput}
                placeholder="••••••••"
                required
                onBlur={validateInput}
                className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            {/* Confirm Password Input */}
            <div className="relative">
              <div className="absolute left-4 top-4 text-neutral-400">
                <FiLock size={20} />
              </div>
              <input
                type="password"
                id="matchPassword"
                autoComplete="new-password"
                value={formData.matchPassword}
                name="matchPassword"
                onChange={handleInput}
                placeholder="••••••••"
                required
                onBlur={validateInput}
                className={`w-full pl-12 pr-4 py-3 border rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 transition-all ${
                  errors && formData.matchPassword
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-neutral-300 focus:border-blue-500 focus:ring-blue-100"
                }`}
              />
            </div>

            {/* Error Message */}
            {errors && formData.matchPassword && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
                <span className="text-base">⚠️</span>
                Passwords do not match
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-medium mt-6"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <FiArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Sign in link */}
          <p className="text-center text-neutral-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
              Sign in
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
