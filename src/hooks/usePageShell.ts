import { useApp } from "../Context/AppContext";
import { usePreventScroll } from "./usePreventScroll";
import { useGetResolution } from "./useGetResolutions";

export const usePageShell = () => {
  const { isMenuOpen } = useApp();
  usePreventScroll(isMenuOpen);

  const { desktop } = useGetResolution();

  const backgroundColor = desktop
    ? "var(--sub-brand-color)"
    : "var(--brand-color)";

  return { isMenuOpen, backgroundColor };
};
