import { useState } from "react";

import * as S from "./SiteHeader.styled";
import { Icon } from "../Icon";

export const SiteHeader = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const handleOpenMenu = () => setMenuOpen((state) => !state);

  return (
    <S.Container aria-label="Шапка сайта">
      <Icon iconPath="/icons/logo-wordmark-white.svg" />
      <button className="menu-btn" onClick={handleOpenMenu}>
        <Icon
          iconPath={
            isMenuOpen ? "/icons/menu-close.svg" : "/icons/menu-burger.svg"
          }
        />
      </button>

      <img src="/image/back-mobile.jpg" className="menu-bg-img" />
    </S.Container>
  );
};
