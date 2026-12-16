import { useApp } from "../../Context/AppContext";
import { usePreventScroll } from "../../hooks/usePreventScroll";
import { Contacts } from "../../components/Contacts";
import { Features } from "../../components/Features";
import { Hero } from "../../components/Hero";
import { Pricing } from "../../components/Pricing";
import { Research } from "../../components/Research";
import { Reviews } from "../../components/Reviews";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { Location } from "../../components/Location";

import * as S from "./Main.styled";

export const Main = () => {
  const { isMenuOpen } = useApp();
  usePreventScroll(isMenuOpen);

  return (
    <S.MainContainer isMenuOpen={isMenuOpen}>
      <h1 className="visually-hidden">
        Pink - приложение для обработки и публикации фотографий
      </h1>
      <SiteHeader />
      <Hero />
      <Features />

      <Research />
      <Reviews />
      <Pricing />
      <Contacts />
      <Location />
      <SiteFooter />
    </S.MainContainer>
  );
};
