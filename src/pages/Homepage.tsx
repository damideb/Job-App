import { Link } from "react-router-dom";
import illustation from "../assets/illustration.svg";
import { useNavigate } from "react-router";
import Logo from "../components/Logo";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

function Homepage() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const features = [
    { icon: "📋", title: "Track Applications", desc: "Monitor all your job applications in one centralized dashboard" },
    { icon: "📅", title: "Schedule Interviews", desc: "Keep track of upcoming interviews and important dates" },
    { icon: "📊", title: "Analytics", desc: "Get insights on your job search progress and success rate" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <Logo />
          {token ? (
            <Link to="/dashboard">
              <button className="btn-primary">
                Dashboard
              </button>
            </Link>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="btn-secondary"
            >
              Login
            </button>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <main className="pt-24 pb-20">
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium border border-blue-200">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                The #1 Job Search Companion
              </div>

              {/* Main Headline */}
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 leading-tight mb-6">
                  Master Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">
                    Job Search
                  </span>
                </h1>
                <p className="text-xl text-neutral-600 leading-relaxed">
                  Track applications, schedule interviews, and land your dream job with our intelligent job tracking platform built for ambitious professionals.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => navigate("/apply")}
                  className="btn-primary flex items-center justify-center gap-2 px-8 py-4 text-base"
                >
                  Start Tracking
                  <FiArrowRight size={20} />
                </button>
                {!token && (
                  <button
                    onClick={() => navigate("/register")}
                    className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 text-base"
                  >
                    Create Account
                    <FiArrowRight size={20} />
                  </button>
                )}
              </div>
            </div>

            {/* Right Illustration */}
            <div className="hidden md:block">
              <img
                src={illustation}
                alt="Job tracking illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-neutral-200">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-neutral-600">
              Powerful tools designed to streamline your job search process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card hover:border-blue-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-12 border border-blue-200">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-5xl font-bold text-blue-600 mb-2">50K+</p>
                <p className="text-neutral-600">Job Seekers Tracking</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-blue-600 mb-2">100K+</p>
                <p className="text-neutral-600">Applications Tracked</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-blue-600 mb-2">95%</p>
                <p className="text-neutral-600">Success Rate</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-8">
            Ready to transform your job search?
          </h2>
          <button
            onClick={() => navigate("/register")}
            className="btn-primary px-8 py-4 text-base"
          >
            Get Started for Free
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-400 py-8 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2024 JobTracker. Built by ambitious developers for ambitious job seekers.</p>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;
