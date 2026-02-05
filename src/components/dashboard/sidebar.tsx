import { Link, useLocation } from "react-router-dom";
import {
  FiPlus,
  FiBriefcase,
  FiUser,
  FiArrowRight,
} from "react-icons/fi";
import MobileMenu from "./mobileMenu";

export default function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  const sideContent = [
    { 
      title: "Add Jobs", 
      Link: "/dashboard", 
      icon: <FiPlus size={20} />,
      description: "Post new jobs"
    },
    {
      title: "Browse Jobs",
      Link: "/dashboard/all-jobs",
      icon: <FiBriefcase size={20} />,
      description: "View all jobs"
    },
    {
      title: "Apply Now",
      Link: "/apply",
      icon: <FiArrowRight size={20} />,
      description: "Apply to jobs"
    },
    {
      title: "Profile",
      Link: "/dashboard/profile",
      icon: <FiUser size={20} />,
      description: "Edit profile"
    },
  ];

  const isActive = (link: string) => pathname === link;

  return (
    <>
      <MobileMenu sideContent={sideContent} />
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-72 flex-shrink-0">
        <div className="fixed left-0 top-0 w-72 h-screen bg-white border-r border-neutral-200 overflow-y-auto pt-24">
          {/* Sidebar Content */}
          <nav className="px-4 py-8 space-y-2">
            {sideContent.map((item, index) => (
              <Link
                key={index}
                to={item.Link}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive(item.Link)
                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                    : "text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                <div className={`flex-shrink-0 ${isActive(item.Link) ? 'text-blue-600' : 'text-neutral-400 group-hover:text-neutral-600'}`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">
                    {item.title}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-200 bg-neutral-50">
            <p className="text-xs text-neutral-500 text-center">
              JobTracker v1.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
