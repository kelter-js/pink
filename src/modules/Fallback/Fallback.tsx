import { useNavigate } from "react-router-dom";

import { PAGES } from "../../constants/enums";
import { Typography } from "../../components/common/Typography";

import { usePageShell } from "../../hooks/usePageShell";

import * as S from "./Fallback.styled";

export const Fallback = () => {
  const { isMenuOpen, backgroundColor } = usePageShell();
  const navigate = useNavigate();

  const handleGoHome = () => navigate(PAGES.HOME);

  return (
    <S.MainContainer isMenuOpen={isMenuOpen} backgroundColor={backgroundColor}>
      <h1 className="visually-hidden">404</h1>
      <S.Container>
        <Typography variant="h2" className="error-code">
          404
        </Typography>
        <Typography variant="h3" className="fallback-title">
          Страница не найдена
        </Typography>
        <Typography className="fallback-text">
          Такой страницы не существует
        </Typography>
        <S.HomeButton onClick={handleGoHome}>
          Вернуться на главную
        </S.HomeButton>
      </S.Container>
    </S.MainContainer>
  );
};