import { useEffect, type RefObject } from "react";

export const useHandleClickOutside = (
  ref: RefObject<HTMLDivElement | null>,
  callback: () => void,
  isActive: boolean = true,
) => {
  useEffect(() => {
    if (!isActive) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (ref.current && !ref.current.contains(target)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, callback, isActive]);
};
