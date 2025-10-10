import { useEffect, useState } from "react";
import useHooks from "../Hooks/useHooks";
import InstallationApp from "./../InstallationApp/InstallationApp";
import { getBookData, removeStoredData } from "../Utility/Utility";
import { FaCaretLeft } from "react-icons/fa";
import loadingImg from "../../assets/logo.png";
import { toast, ToastContainer } from "react-toastify";
const InstallationApps = () => {
  const [apps] = useHooks();
  const [installation, setInstallation] = useState([]);
  const [sort, setSort] = useState("");
  const handleSort = (type) => {
    setSort(type);
    if (type === "High-Low") {
      const sortedByHighToLow = [...installation].sort(
        (a, b) => b.size - a.size
      );
      setInstallation(sortedByHighToLow);
    }
    setSort(type);
    if (type === "Low-High") {
      const sortedByLowToHigh = [...installation].sort(
        (a, b) => a.size - b.size
      );
      console.log(sortedByLowToHigh);
      setInstallation(sortedByLowToHigh);
    }
  };
  useEffect(() => {
    if (apps.length > 0) {
      const storedAppsData = getBookData();
      const installtionApps = apps.filter((app) =>
        storedAppsData.includes(app.id)
      );
      setInstallation(installtionApps);
    }
  }, [apps]);
  const RemoveUnstall = (id) => {
    const updated = installation.filter((app) => app.id !== id);
    toast("✅ App Unstall Successfully !", {
      position: "top-center",
      autoClose: 1000,
      style: { backgroundColor: "#fff", color: "#000" },
    });
    setInstallation(updated);
    removeStoredData(id);
    <div>not fund</div>
  };
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
      {loading ? (
        <div className="flex justify-center items-center h-[300px]">
          <img
            src={loadingImg}
            alt="loading"
            className="w-24 h-24 animate-spin"
          />
          <h2 className="text-2xl font-semibold text-gray-600">
            Loading apps...
          </h2>
        </div>
      ) : (
        <>
          <div className="max-w-6xl mx-auto md:p-0 p-2 ">
            <div className="text-center">
              <h1 className="text-[45px] font-bold text-[#001931] md:leading-[65px] leading-[50px]">
                Your Installed Apps
              </h1>
              <p className="text-[#627382] text-[18px] font-normal md:p-2 p-2">
                Explore All Trending Apps on the Market developed by us
              </p>
            </div>
            <div className="flex justify-between items-center">
              <h3 className="text-[22px] font-semibold text-[#001931]">
                {installation.length} Apps Found
              </h3>
              <details className="dropdown">
                <summary className="btn m-1 flex items-center gap-1 peer">
                  Sort by size <FaCaretLeft />
                  {sort ? sort : ""}
                </summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                  <li>
                    <a onClick={() => handleSort("High-Low")}>High-Low{}</a>
                  </li>
                  <li>
                    <a onClick={() => handleSort("Low-High")}>Low-High</a>
                  </li>
                </ul>
              </details>
            </div>
            {installation.map((installationApp) => (
              <InstallationApp
                key={installationApp.id}
                RemoveUnstall={RemoveUnstall}
                installationApp={installationApp}
              ></InstallationApp>
            ))}
          </div>
        </>
      )}
      <ToastContainer />
    </div>
  );
};

export default InstallationApps;
