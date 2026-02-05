import { FiSearch, FiMapPin, FiBriefcase } from "react-icons/fi";

type Details = {
  query: string;
  location: string;
  employment_types: string;
};

type Props = {
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  searchDetails: Details;
  setSearchParams: (searchParams: Details) => void;
  searching: boolean;
};

export default function JobSearch({
  handleInputChange,
  searchDetails,
  setSearchParams,
  searching
}: Props) {
  function handleJobSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { query, location, employment_types } = searchDetails;
    setSearchParams({
      query: query,
      location: location,
      employment_types: employment_types,
    });
  }

  return (
    <form
      onSubmit={handleJobSearch}
      className="card"
    >
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-neutral-900 mb-2">
          Find Your Next Opportunity
        </h2>
        <p className="text-neutral-600">
          Search thousands of job openings from top companies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Job Title */}
        <div className="md:col-span-2 relative">
          <label className="block text-sm font-semibold text-neutral-700 mb-2">
            Job Title
          </label>
          <div className="relative">
            <div className="absolute left-4 top-12 text-neutral-400">
              <FiBriefcase size={20} />
            </div>
            <input
              placeholder="e.g. Software Engineer"
              required
              value={searchDetails.query}
              onChange={handleInputChange}
              type="search"
              name="query"
              className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>

        {/* Location */}
        <div className="relative">
          <label className="block text-sm font-semibold text-neutral-700 mb-2">
            Location
          </label>
          <div className="relative">
            <div className="absolute left-4 top-12 text-neutral-400">
              <FiMapPin size={20} />
            </div>
            <input
              placeholder="e.g. San Francisco"
              required
              value={searchDetails.location}
              name="location"
              type="search"
              onChange={handleInputChange}
              className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>

        {/* Job Type */}
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-2">
            Employment Type
          </label>
          <select
            onChange={handleInputChange}
            name="employment_types"
            value={searchDetails.employment_types}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          >
            <option value="FULLTIME">Full-time</option>
            <option value="PARTTIME">Part-time</option>
            <option value="INTERN">Internship</option>
            <option value="CONTRACTOR">Contract</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <div className="flex gap-4 mt-6 pt-4 border-t border-neutral-200">
        <button
          type="submit"
          disabled={searching}
          className="btn-primary flex items-center justify-center gap-2 px-8 py-3 disabled:opacity-60"
        >
          <FiSearch size={20} />
          {searching ? "Searching..." : "Search Jobs"}
        </button>
      </div>
    </form>
  );
}
