import { usePageShell } from "../../hooks/usePageShell";
import { ContestForm } from "../../components/ContestForm";
import { Hero } from "../../components/Hero";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";

import * as S from "../Main/Main.styled";

export const Form = () => {
  const { isMenuOpen, backgroundColor } = usePageShell();

  return (
    <S.MainContainer isMenuOpen={isMenuOpen} backgroundColor={backgroundColor}>
      <h1 className="visually-hidden">Конкурс на самое безбашенное путешествие с Pink</h1>
      <SiteHeader />
      <Hero />
      <ContestForm />
      <SiteFooter />
    </S.MainContainer>
  );
};