import {
  createContext,
  type PropsWithChildren,
  useContext,
  type ReactNode,
} from "react";

import type { AppContextData } from "./types";
import { useMenuState } from "./useMenuState";

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext<AppContextData>({} as AppContextData);

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext);

export const AppContextProvider = ({
  children,
}: PropsWithChildren): ReactNode => {
  const value = useMenuState();

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
