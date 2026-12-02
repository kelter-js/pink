import { useEffect } from "react";

export const usePreventScroll = (shouldPrevent: boolean) => {
  useEffect(() => {
    if (shouldPrevent) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        if (document.body.style.overflow === "hidden") {
          document.body.style.overflow = originalOverflow || "";
        }
      };
    }
  }, [shouldPrevent]);
};
