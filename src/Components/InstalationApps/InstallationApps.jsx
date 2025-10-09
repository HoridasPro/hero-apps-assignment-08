import { useEffect, useState } from "react";
import useHooks from "../Hooks/useHooks";
import InstallationApp from "./../InstallationApp/InstallationApp";
import { getBookData } from "../Utility/Utility";
const InstallationApps = () => {
  const [apps] = useHooks();
  const [installation, setInstallation] = useState([]);
  const [sort, setSort] = useState("");
  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortedByPages = [...installation].sort((a, b) => a.size - b.size);
      console.log(sortedByPages);
      // setInstallation(sortedByPages)
    }
  };
  useEffect(() => {
    if (apps.length > 0) {
      const storedAppsData = getBookData();
      const installtionApps = apps.filter((app) =>
        storedAppsData.includes(app.id)
      );
      setInstallation(installtionApps);
      console.log(installtionApps);
    }
  }, [apps]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center">
        <h1 className="text-[45px] font-bold text-[#001931]">
          Your Installed Apps
        </h1>
        <p className="text-[#627382] text-[18px] font-normal">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center">
        <h3 className="text-[22px] font-semibold text-[#001931]">
          {installation.length} Apps Found
        </h3>
        <details className="dropdown">
          <summary className="btn m-1">
            Sort by size :{sort ? sort : ""}
          </summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <a onClick={() => handleSort("pages")}>High to Low{}</a>
            </li>
            <li>
              <a onClick={() => handleSort("ratings")}>Low to High</a>
            </li>
          </ul>
        </details>
      </div>
      {installation.map((installationApp) => (
        <InstallationApp installationApp={installationApp}></InstallationApp>
      ))}
    </div>
  );
};

export default InstallationApps;
