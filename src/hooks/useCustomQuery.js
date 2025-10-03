import { useContext, useEffect, useState } from "react";
import { CustomQueryContext } from "../providers/CustomQueryProviders";

const useCustomQuery = ({ queryKey, queryFn, staleTime }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isFetching, setIsFetching] = useState(false);

  const { data, setData, cache, setCache } = useContext(CustomQueryContext);

  const key = JSON.stringify(queryKey);

  const updateCache = (key, value) => {
    setCache((prev) => new Map(prev.set(key, value)));
  };

  const fetchData = async (refetching = false) => {
    try {
      if (!refetching) {
        setIsLoading(true);
      }
      setIsFetching(true);
      const res = await queryFn();
      const now = new Date();
      setData(res);
      setError(null);

      updateCache(key, { data: res, updatedAt: now });
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
      setIsFetching(false);
    }
  };

  useEffect(() => {
    const now = new Date();
    const cachedData = cache.get(key);
    console.log(cachedData, cache);
    if (cachedData) {
      // check if data is stale
      if (now - cachedData.updatedAt > staleTime) {
        setData(cachedData.data);
        fetchData();
      } else {
        // not stale, skip fetching
        setData(cachedData.data);
      }
    } else {
      // no cache, fetch data
      fetchData();
    }
  }, []);

  const refetch = () => {
    fetchData(true);
  };

  return { data, isLoading, isError: !!error, error, refetch, isFetching };
};

export default useCustomQuery;
