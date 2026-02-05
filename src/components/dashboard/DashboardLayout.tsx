import { Outlet } from "react-router";
import Header from "./header";
import Sidebar from "./sidebar";
import { AuthBase } from "../../api/authBase";
import { useEffect } from "react";
import Loader from "../loader";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import { useError } from "../../hooks/error";
import useGlobalContext from "../../hooks/globalContext";

export default function DashboardLayout() {
  const { dispatch, loading, setLoading } = useGlobalContext();
  const { setError } = useError();

  useEffect(() => {
    const getUser = async function () {
      try {
        const response = await AuthBase.get("/user/getUser");
        const data = response;
        if (data.status === 200) {
          dispatch({
            type: "GetCurrentUser",
            payload: { user: data.data.user },
          });
        }
      } catch (err) {
        const error = err as AxiosError;
        if (!error.response) {
          toast.error(
            "Network Error: Please check your internet connection and refresh."
          );
        }
        setError(`${error.message}. Please, dismiss to reload the app `);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex min-h-screen bg-neutral-50">
          {/* Fixed Header */}
          <Header />

          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <main className="flex-1 w-full md:ml-72">
            <div className="pt-24 px-4 md:px-8 pb-8">
              <Outlet />
            </div>
          </main>
        </div>
      )}
    </>
  );
}
