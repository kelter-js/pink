import { useState } from "react";

export const useMapState = () => {
  const [isLoading, setLoading] = useState(true);

  const handleFrameLoading = () => setLoading((state) => !state);

  return { isLoading, handleFrameLoading };
};
