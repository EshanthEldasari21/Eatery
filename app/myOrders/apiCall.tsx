import React, { useEffect, useState } from "react";

type ApiDetails<T> = {
  data: T | null;
  error: string | null;
  loading: boolean;
};

const useFetch = <T = any>(url: string): ApiDetails<T> => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchedData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }

        const jsonData = await response.json();
        setData(jsonData.myorders as T);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchedData();
  }, [url]);

  return { data, error, loading };
};

export default useFetch;
