import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../../components/JobCard";
import StatsCard from "../../components/dashboard/StatsCard";
import { AuthBase } from "../../api/authBase";
import { GridLoader } from "react-spinners";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import SearchContainer from "../../components/dashboard/searchContainer";
import { jobDetails } from "../../types/types";
import { useError } from "../../hooks/error";
import { FiBriefcase, FiCheck, FiX, FiClock } from "react-icons/fi";

export default function GetJob() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobList, setJobList] = useState<jobDetails[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [totalPages, setTotalPages] = useState(0);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [searchValue, setSearchValue] = useState({
    company: searchParams.get("company") || "",
    status: searchParams.get("status") || "All",
    jobType: searchParams.get("jobType") || "All",
  });

  const { setError } = useError();

  // Calculate stats
  const acceptedCount = jobList.filter(j => j.status === "Accepted").length;
  const rejectedCount = jobList.filter(j => j.status === "Rejected").length;
  const pendingCount = jobList.filter(j => j.status === "Pending").length;

  const getAllJobs = async () => {
    const { company, status, jobType } = searchValue;
    setLoadingJobs(true);
    try {
      const response = await AuthBase.get(`/jobs`, {
        params: {
          company: company,
          status: status,
          jobType: jobType,
          page: page,
        }
      });
      const data = response.data.jobs;
      setCount(response.data.count);
      setJobList(data);
      setTotalPages(response.data.numOfPages);
    } catch (err) {
      const error = err as AxiosError;
      if (!error.response) {
        toast.error(
          "Network Error: Please check your internet connection and refresh."
        );
      }
      setError(`${error.message}.Please, dismiss to reload the app`);
      console.error(error);
    } finally {
      setLoadingJobs(false);
    }
  };

  useEffect(() => {
    getAllJobs();
  }, [searchParams]);

  const handlePrevPage = () => {
    setPage((prevState) => {
      const CurrentPage = prevState - 1;
      setSearchParams((searchParams) => {
        searchParams.set("page", CurrentPage.toString());
        return searchParams;
      });
      return CurrentPage;
    });
  };

  const handleNextPage = () => {
    setPage((prevState) => {
      const next = prevState + 1;
      const currentParams = Object.fromEntries(searchParams.entries());
      setSearchParams({ ...currentParams, page: next.toString() });
      return next;
    });
  };

  const deleteJob = async (id: string) => {
    try {
      await AuthBase.delete(`/jobs/${id}`);
      getAllJobs();
      toast.success("Job deleted successfully");
    } catch (err) {
      const error = err as AxiosError;
      if (!error.response) {
        toast.error(
          "Network Error: Please check your internet connection and refresh."
        );
      } else {
        toast.error("Unable to delete. Please try again");
      }
      console.log(error);
    }
  };

  const resetFilter = () => {
    setSearchValue({ company: "", status: "All", jobType: "All" });
    if (searchParams.size) {
      setSearchParams({});
      setPage(1);
    }
  };

  return (
    <main className="w-full max-w-7xl mx-auto px-4 pt-20 pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Your Applications
        </h1>
        <p className="text-neutral-600">
          Track and manage all your job applications in one place
        </p>
      </div>

      {/* Stats */}
      {!loadingJobs && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatsCard
            icon={<FiBriefcase size={24} />}
            label="Total Applications"
            value={count}
            color="blue"
          />
          <StatsCard
            icon={<FiCheck size={24} />}
            label="Accepted"
            value={acceptedCount}
            change={acceptedCount > 0 ? "+1" : "0"}
            color="green"
          />
          <StatsCard
            icon={<FiClock size={24} />}
            label="Pending"
            value={pendingCount}
            color="orange"
          />
          <StatsCard
            icon={<FiX size={24} />}
            label="Rejected"
            value={rejectedCount}
            color="red"
          />
        </div>
      )}

      {/* Filters */}
      <SearchContainer
        setSearchValue={setSearchValue}
        searchValue={searchValue}
        setSearchParams={setSearchParams}
        searchParams={searchParams}
        resetFilter={resetFilter}
        loadingJobs={loadingJobs}
      />

      {/* Loading State */}
      {loadingJobs ? (
        <div className="flex flex-col items-center justify-center py-16">
          <GridLoader size={15} color={"#3b82f6"} loading={loadingJobs} />
          <p className="text-neutral-600 mt-4">Loading applications...</p>
        </div>
      ) : (
        <>
          {/* Empty State */}
          {jobList.length === 0 ? (
            <div className="card text-center py-16">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                No applications yet
              </h3>
              <p className="text-neutral-600 mb-6">
                Start tracking your job search by adding your first application
              </p>
            </div>
          ) : (
            <>
              {/* Job Grid */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">
                  {count} Application{count !== 1 ? "s" : ""} Found
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {jobList?.map((job, i) => (
                    <JobCard key={i} job={job} handleDelete={deleteJob} />
                  ))}
                </div>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-4 pt-8 border-t border-neutral-200">
                  <button
                    disabled={page === 1}
                    onClick={handlePrevPage}
                    className="btn-secondary disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-2 px-4 py-2">
                    <span className="text-sm text-neutral-600">
                      Page {page} of {totalPages}
                    </span>
                  </div>
                  <button
                    disabled={page >= totalPages}
                    onClick={handleNextPage}
                    className="btn-secondary disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}
