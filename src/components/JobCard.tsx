import { useNavigate } from "react-router";
import { IoLocationOutline } from "react-icons/io5";
import { CgCalendarDates } from "react-icons/cg";
import { MdOutlineWorkHistory } from "react-icons/md";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

import { jobDetails } from "../types/types";
import { formatDate } from "../utils/utils";

type Props = {
  job: jobDetails,
  handleDelete: (id: string) => Promise<void>,
}

export default function JobCard({ job, handleDelete }: Props) {
  const navigate = useNavigate();

  const deleteJob = async () => {
    const id = job._id as string
    await handleDelete(id)
  }

  const status = job.status;
  const date = job.createdAt as string
  const formattedDate = formatDate(date)
  const position = job.position
  const newPosition = position.charAt(0).toUpperCase() + position.slice(1);

  const getStatusClass = () => {
    switch (status) {
      case "Accepted":
        return "status-accepted";
      case "Rejected":
        return "status-rejected";
      case "Pending":
        return "status-pending";
      default:
        return "status-neutral";
    }
  };

  return (
    <div className="card w-full lg:w-[420px] hover:shadow-lg transition-all duration-300 group">
      {/* Header with Company Avatar */}
      <div className="flex gap-4 pb-4 border-b border-neutral-200">
        <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-lg shadow-md">
          {job.company.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold text-neutral-900 truncate">
            {newPosition}
          </h2>
          <p className="text-sm text-neutral-500">
            {job.company}
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-4 py-5">
        <div className="flex gap-3 items-start">
          <IoLocationOutline className="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5" />
          <span className="text-sm text-neutral-600">
            {job.jobLocation}
          </span>
        </div>
        <div className="flex gap-3 items-start">
          <CgCalendarDates className="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5" />
          <span className="text-sm text-neutral-600">
            {formattedDate}
          </span>
        </div>
        <div className="flex gap-3 items-start">
          <MdOutlineWorkHistory className="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5" />
          <span className="text-sm text-neutral-600">
            {job.jobType}
          </span>
        </div>
        <div>
          <span className={getStatusClass()}>
            {job.status}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-neutral-200">
        <button
          onClick={() => navigate(`/dashboard/edit/${job?._id}`)}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors font-medium text-sm"
        >
          <FiEdit2 size={16} />
          Edit
        </button>
        <button
          onClick={deleteJob}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors font-medium text-sm"
        >
          <FiTrash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
