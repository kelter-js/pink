import { BrowserRouter, Route, Routes } from "react-router-dom";

import { PAGES } from "./constants/enums";
import { Main } from "./modules/Main";
import { Form } from "./modules/Form";
import { Catalog } from "./modules/Catalog";
import { Fallback } from "./modules/Fallback";
import { AppContextProvider } from "./Context/AppContext";

const App = () => (
  <AppContextProvider>
    <BrowserRouter>
      <Routes>
        <Route path={PAGES.HOME} element={<Main />} />
        <Route path={PAGES.FORM} element={<Form />} />
        <Route path={PAGES.CATALOG} element={<Catalog />} />
        <Route path="*" element={<Fallback />} />
      </Routes>
    </BrowserRouter>
  </AppContextProvider>
);

export default App;