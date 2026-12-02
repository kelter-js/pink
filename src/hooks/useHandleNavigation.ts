import { useNavigate } from "react-router-dom";

import { useApp } from "../Context/AppContext";
import { useGetResolution } from "./useGetResolutions";

export const useHandleNavitaion = () => {
  const navigate = useNavigate();
  const { toggleMenu } = useApp();
  const { desktop } = useGetResolution();

  const handleNavigate = (path: string) => {
    if (!desktop) {
      toggleMenu();
    }

    if (path.includes("#")) {
      const elem = document.querySelector(path);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(path);
    }
  };

  return handleNavigate;
};
