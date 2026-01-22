import { useCallback, useEffect, useState } from "react";

async function sendHttpRequest(url, config) {
  const response = await fetch(url, config);
  const resData = await response.json();

  if (!response.ok) {
    throw new Error(
      resData.message || "Something went wrong, fail to send request",
    );
  }

  return resData;
}

export default function useHttp(url, confiq, initialState) {
  const [data, setData] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState();

  function clearData() {
    setData(initialState);
  }

  const sendRequest = useCallback(
    async function sendRequest(data) {
      setIsLoading(true);
      try {
        const resData = await sendHttpRequest(url, { ...confiq, body: data });
        setData(resData);
      } catch (error) {
        setError(error.message || "Something went wrong");
      }
      setIsLoading(false);
    },
    [url, confiq],
  );

  useEffect(() => {
    if ((confiq && (confiq.method === "GET" || !confiq.method)) || !confiq) {
      sendRequest();
    }
  }, [sendRequest, confiq]);

  return {
    data,
    isLoading,
    error,
    sendRequest,
    clearData,
  };
}
