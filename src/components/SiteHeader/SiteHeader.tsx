import { useState } from "react";

import * as S from "./SiteHeader.styled";
import { Icon } from "../Icon";
import { Menu } from "./components/Menu";

export const SiteHeader = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const handleOpenMenu = () => setMenuOpen((state) => !state);

  return (
    <S.Container isOpen={isMenuOpen} aria-label="Шапка сайта">
      <S.HeaderData>
        <Icon iconPath="/icons/logo-wordmark-white.svg" />
        <button className="menu-btn" onClick={handleOpenMenu}>
          <Icon
            iconPath={
              isMenuOpen ? "/icons/menu-close.svg" : "/icons/menu-burger.svg"
            }
          />
        </button>
      </S.HeaderData>

      {isMenuOpen && <Menu />}
    </S.Container>
  );
};
