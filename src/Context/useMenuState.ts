import { useMemo, useState } from "react";

import type { AppContextData } from "./types";

export const useMenuState = (): AppContextData => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((state) => !state);

  return useMemo(() => ({ isMenuOpen, toggleMenu }), [isMenuOpen]);
};
