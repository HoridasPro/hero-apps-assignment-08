import axios from "axios";
import React, { useEffect, useState } from "react";
 

const useHooks = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    axios("/Apps.json")
      .then((data) => setApps(data.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return [apps, loading, error];
};

export default useHooks;
