import { usePageShell } from "../../hooks/usePageShell";
import { Gallery } from "../../components/Gallery";
import { Hero } from "../../components/Hero";
import { PhotoEditor } from "../../components/PhotoEditor";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";

import * as S from "./Catalog.styled";

export const Catalog = () => {
  const { isMenuOpen, backgroundColor } = usePageShell();

  return (
    <S.MainContainer
      isMenuOpen={isMenuOpen}
      backgroundColor={`linear-gradient(to bottom, ${backgroundColor} 350px, var(--second-main-color) 350px);`}
    >
      <h1 className="visually-hidden">Фотографии пользователей Pink</h1>
      <SiteHeader />
      <Hero />
      <Gallery />
      <PhotoEditor />
      <SiteFooter />
    </S.MainContainer>
  );
};