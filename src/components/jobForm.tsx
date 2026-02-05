import { jobDetails } from "../types/types";
import { FiBriefcase, FiMapPin, FiArrowRight } from "react-icons/fi";

type Props = {
  title: string;
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  jobDetails: jobDetails;
  handleFormSubmit: () => void;
  Loading: boolean
};

export default function JobForm({ title, handleInputChange, jobDetails, handleFormSubmit, Loading }: Props) {
  const isFormValid = jobDetails?.position && jobDetails?.company && jobDetails?.jobLocation && jobDetails?.jobType;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-24 pb-12">
      <div className="card">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">
            {title}
          </h2>
          <p className="text-neutral-600">
            Fill in the details of your job application to track your progress
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Position */}
            <div className="md:col-span-2">
              <label htmlFor="position" className="block text-sm font-semibold text-neutral-700 mb-2">
                Job Position <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-4 text-neutral-400">
                  <FiBriefcase size={20} />
                </div>
                <input
                  type="text"
                  id="position"
                  name="position"
                  placeholder="e.g. Senior Software Engineer"
                  required
                  onChange={handleInputChange}
                  value={jobDetails?.position}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label htmlFor="company" className="block text-sm font-semibold text-neutral-700 mb-2">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="e.g. Google, Meta"
                required
                onChange={handleInputChange}
                value={jobDetails?.company}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            {/* Job Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-neutral-700 mb-2">
                Location <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-4 text-neutral-400">
                  <FiMapPin size={20} />
                </div>
                <input
                  type="text"
                  id="location"
                  name="jobLocation"
                  placeholder="e.g. San Francisco, CA"
                  required
                  onChange={handleInputChange}
                  value={jobDetails?.jobLocation}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
            </div>

            {/* Job Type */}
            <div>
              <label htmlFor="jobType" className="block text-sm font-semibold text-neutral-700 mb-2">
                Job Type <span className="text-red-500">*</span>
              </label>
              <select
                id="jobType"
                name="jobType"
                required
                onChange={handleInputChange}
                value={jobDetails?.jobType}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              >
                <option value="">Select Job Type</option>
                <option value="Full-time">Full Time</option>
                <option value="Part-time">Part Time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            {/* Job Status */}
            <div>
              <label htmlFor="jobStatus" className="block text-sm font-semibold text-neutral-700 mb-2">
                Application Status <span className="text-red-500">*</span>
              </label>
              <select
                id="jobStatus"
                name="status"
                onChange={handleInputChange}
                value={jobDetails?.status}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              >
                <option value="Pending">Pending</option>
                <option value="Interview">Interview Scheduled</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={handleFormSubmit}
              disabled={!isFormValid || Loading}
              className="btn-primary flex items-center justify-center gap-2 flex-1 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {Loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Submitting...
                </>
              ) : (
                <>
                  Save Application
                  <FiArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
